#!/usr/bin/env python3
"""Sends the built site to the company hosting over FTPS, changed files only.

  ftp_sync.py --manifest dist        write the list of files and their hashes into dist (done by package.sh)
  ftp_sync.py --test dist            connect and count what would change; changes nothing
  ftp_sync.py --live dist            send new and changed files, remove files that this script sent before and are gone

Settings from the environment: FTP_HOST, FTP_USER, FTP_PASSWORD (optional FTP_PORT).
Only files named in the list on the server are ever removed. Logs of a public repository are public:
print counts only, never names from the server, the host or the account.
"""
import ftplib, hashlib, io, json, os, queue, ssl, sys, threading, time

LIST = '.cph-files.json'
MARK = b'PT Catur Putraharmonis website'
LANES = 4


def stop(text):
    print(f'::error::{text}')
    sys.exit(1)


def scan(root):
    out = {}
    for folder, _, names in os.walk(root):
        for name in names:
            full = os.path.join(folder, name)
            path = os.path.relpath(full, root).replace(os.sep, '/')
            if path != LIST:
                with open(full, 'rb') as f:
                    out[path] = hashlib.sha256(f.read()).hexdigest()
    return out


class FTPS(ftplib.FTP_TLS):
    """Encrypted data connections that reuse the login session; many hosts require it."""
    def ntransfercmd(self, cmd, rest=None):
        conn, size = ftplib.FTP.ntransfercmd(self, cmd, rest)
        if self._prot_p:
            conn = self.context.wrap_socket(conn, server_hostname=self.host, session=self.sock.session)
        return conn, size


def connect():
    ftp = FTPS(context=ssl.create_default_context(), timeout=45)
    ftp.connect(os.environ['FTP_HOST'].strip(), int(os.environ.get('FTP_PORT') or 21))
    ftp.login(os.environ['FTP_USER'].strip(), os.environ['FTP_PASSWORD'])
    ftp.prot_p()
    # The main hosting account opens in the home folder; an account made for the site opens in the web root.
    try:
        ftp.cwd('public_html')
    except ftplib.error_perm:
        pass
    ftp.voidcmd('TYPE I')
    return ftp


def read(ftp, path):
    """File content, or None when it does not exist. Any other failure is raised."""
    buf = io.BytesIO()
    try:
        ftp.retrbinary(f'RETR {path}', buf.write)
    except ftplib.error_perm as e:
        if str(e).startswith('550'):
            return None
        raise
    return buf.getvalue()


def check_server(ftp):
    """The list of files sent before. Stops when another website is still in the folder."""
    known = read(ftp, LIST)
    if known is not None:
        try:
            return json.loads(known)
        except ValueError:
            print('The file list on the server is damaged: every file will be sent again.')
            return {}
    rules, home = read(ftp, '.htaccess'), read(ftp, 'index.php')
    if home is not None or (rules is not None and MARK not in rules):
        stop('Another website is still in the web folder. Back it up and move it away first. Nothing was changed.')
    return {}


def send(root, paths, state):
    """Uploads with a few connections side by side; each file is tried three times."""
    todo, failed, lock = queue.Queue(), [], threading.Lock()
    for p in paths:
        todo.put(p)

    def lane():
        ftp = None
        while True:
            try:
                path = todo.get_nowait()
            except queue.Empty:
                break
            for attempt in range(3):
                try:
                    ftp = ftp or connect()
                    with open(os.path.join(root, path), 'rb') as f:
                        ftp.storbinary(f'STOR {path}', f)
                    with lock:
                        state[path] = NEW[path]
                    break
                except (ftplib.Error, OSError, EOFError) as e:
                    if ftp:
                        ftp.close()
                    ftp = None
                    if attempt == 2:
                        with lock:
                            failed.append((path, type(e).__name__))
                    time.sleep(2 * (attempt + 1))
        if ftp:
            try:
                ftp.quit()
            except (ftplib.Error, OSError, EOFError):
                ftp.close()

    lanes = [threading.Thread(target=lane) for _ in range(min(LANES, len(paths)))]
    for t in lanes:
        t.start()
    for t in lanes:
        t.join()
    return failed


def main(mode, root):
    global NEW
    NEW = scan(root)
    if mode == '--manifest':
        with open(os.path.join(root, LIST), 'w') as f:
            json.dump(NEW, f, sort_keys=True)
        return
    if len(NEW) < 1000 or 'id/index.html' not in NEW:
        stop('The build looks incomplete. Nothing was changed.')
    try:
        ftp = connect()
    except ssl.SSLCertVerificationError:
        stop('The certificate does not match the server address. Use the server name that Exabytes gives for FTP.')
    except ftplib.error_perm:
        stop('The FTP user name or password was not accepted.')
    except (OSError, EOFError, ftplib.Error) as e:
        stop(f'No connection to the FTP server ({type(e).__name__}).')
    old = check_server(ftp)
    changed = sorted((p for p in NEW if old.get(p) != NEW[p]), key=lambda p: (p.endswith('.html'), p))
    gone = sorted(p for p in old if p not in NEW)
    print(f'{len(NEW)} files in the site, {len(changed)} to send, {len(gone)} to remove.')
    if mode != '--live':
        print('Test only: the connection works and nothing was changed.')
        ftp.quit()
        return
    for folder in sorted({'/'.join(p.split('/')[:i]) for p in changed for i in range(1, p.count('/') + 1)}):
        try:
            ftp.mkd(folder)
        except ftplib.error_perm:
            pass  # already there
    ftp.close()
    state = dict(old)
    # Pictures and styles first, pages after them, so no page asks for a file that is not there yet.
    failed = send(root, [p for p in changed if not p.endswith('.html')], state)
    if not failed:
        failed = send(root, [p for p in changed if p.endswith('.html')], state)
    ftp = connect()
    if not failed:
        for p in gone:
            try:
                ftp.delete(p)
            except ftplib.error_perm:
                pass  # already gone
            state.pop(p, None)
    ftp.storbinary(f'STOR {LIST}', io.BytesIO(json.dumps(state, sort_keys=True).encode()))
    page = read(ftp, 'id/index.html')
    ftp.quit()
    if failed:
        stop(f'{len(failed)} files were not sent. Run again to finish; the files already sent are kept.')
    if page is None or hashlib.sha256(page).hexdigest() != NEW['id/index.html']:
        stop('The homepage on the server does not match the build.')
    print('Done. The homepage on the server matches the build.')


if __name__ == '__main__':
    if len(sys.argv) != 3 or sys.argv[1] not in ('--manifest', '--test', '--live'):
        sys.exit(__doc__)
    try:
        main(sys.argv[1], sys.argv[2])
    except (ftplib.Error, OSError, EOFError) as e:
        stop(f'The connection to the FTP server broke off ({type(e).__name__}). Run again to finish.')
