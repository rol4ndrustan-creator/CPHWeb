// Static server for dist/. PREFIX mounts the site under a sub-path, as on GitHub Pages:
//   PREFIX=/CPHWeb/v2 PORT=4174 node serve.js
const http = require('http'); const fs = require('fs'); const path = require('path');
const root = path.join(__dirname, 'dist');
const prefix = (process.env.PREFIX || '').replace(/\/$/, '');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };
const port = process.env.PORT || 4173;
http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (prefix) { if (!p.startsWith(prefix + '/') && p !== prefix) { res.writeHead(404); return res.end('Not found'); } p = p.slice(prefix.length) || '/'; }
  let f = path.join(root, p);
  if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404, { 'content-type': 'text/html' }); return fs.createReadStream(path.join(root, '404.html')).pipe(res); }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(port, () => console.log(`http://localhost:${port}${prefix}/`));
