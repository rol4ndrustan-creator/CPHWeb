// What's New admin. A static page: it reads and writes news/<slug>/ on the deploy branch through the GitHub API, one commit
// per save, and that commit starts the publishing workflow. The access code lives in sessionStorage only.
(function () {
  'use strict';
  var REPO = '/repos/rol4ndrustan-creator/CPHWeb', BRANCH = 'claude/cph-v2', ROOT = 'news/', MAX = 8;
  var CAT = { event: 'Kegiatan', field: 'Kerja lapangan', award: 'Penghargaan', product: 'Produk', notice: 'Pengumuman', guide: 'Panduan', industry: 'Info industri' }, LANG = ['id', 'en', 'zh'], KEYS = ['title', 'summary', 'body'];
  var $ = function (id) { return document.getElementById(id); }, esc = newsFmt.esc;
  var token = sessionStorage.getItem('cph-news') || '', posts = [], head = '', cur = null, lang = 'id', dirty = false, busy = false, pollId = 0;

  function api(path, opt) {
    opt = opt || {};
    return fetch('https://api.github.com' + REPO + path, { method: opt.method || 'GET', cache: 'no-store', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token, 'X-GitHub-Api-Version': '2022-11-28' }, body: opt.body ? JSON.stringify(opt.body) : undefined })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (r.ok) return j; var e = new Error(j.message || r.status); e.status = r.status; throw e; }); });
  }
  function why(e) {
    if (e.status === 401) return 'Kode akses salah atau sudah kedaluwarsa. Minta kode baru ke pengelola situs.';
    if (e.status === 403 || e.status === 404) return 'Kode akses ini tidak punya izin menyimpan. Minta pengelola memberi izin "Contents: Read and write".';
    if (e.user) return e.message;
    return 'Tidak berhasil. Periksa koneksi internet, lalu coba lagi. (' + e.message + ')';
  }
  function user(m) { var e = new Error(m); e.user = true; return e; }
  function say(m, kind) { var x = $('msg'); x.hidden = !m; x.textContent = m || ''; x.className = 'msg ' + (kind || ''); if (m) x.scrollIntoView({ block: 'center' }); }
  function view(v) { ['login', 'list', 'edit', 'done'].forEach(function (k) { $('v-' + k).hidden = k !== v; }); $('out').hidden = v === 'login'; if (v !== 'done') pollId++; window.scrollTo(0, 0); }
  function lock(on) { busy = on; ['pub', 'draft', 'new', 'back'].forEach(function (k) { $(k).disabled = on; }); document.querySelectorAll('#posts button').forEach(function (b) { b.disabled = on; }); }
  function utf8(b64) { return new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, '')), function (c) { return c.charCodeAt(0); })); }

  // ---- reading ----
  function state() {
    return api('/git/ref/heads/' + BRANCH).then(function (r) { return api('/git/commits/' + r.object.sha).then(function (c) { return api('/git/trees/' + c.tree.sha + '?recursive=1').then(function (t) { return { commit: r.object.sha, tree: c.tree.sha, files: t.tree.filter(function (f) { return f.type === 'blob' && f.path.indexOf(ROOT) === 0; }) }; }); }); });
  }
  function load() {
    say('Memuat daftar…');
    return state().then(function (s) {
      head = s.commit;
      return Promise.all(s.files.filter(function (f) { return /^news\/[a-z0-9-]+\/post\.json$/.test(f.path); }).map(function (f) {
        return api('/git/blobs/' + f.sha).then(function (b) { var x = JSON.parse(utf8(b.content)); x.slug = f.path.split('/')[1]; x.sha = f.sha; return x; }).catch(function (e) { if (e.status) throw e; return null; });
      }));
    }).then(function (l) { posts = l.filter(function (x) { return x && x.title && x.photos; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }); list(); say(''); view('list'); });
  }
  function raw(slug, f) { return 'https://raw.githubusercontent.com' + REPO.slice(6) + '/' + head + '/' + ROOT + slug + '/' + f; }
  function list() {
    $('posts').innerHTML = posts.length ? posts.map(function (x, i) {
      return '<li>' + (x.photos[0] ? '<img alt="" src="' + esc(raw(x.slug, x.photos[0].s)) + '">' : '<i></i>') + '<div><b>' + esc(x.title.id) + '</b><small>' + esc(x.date) + ' · ' + esc(CAT[x.category] || '') + '</small></div><span class="st' + (x.status === 'draft' ? ' d">Draf' : '">Terbit') + '</span><button type="button" data-ed="' + i + '" aria-label="Ubah: ' + esc(x.title.id) + '">Ubah</button><button type="button" class="ghost" data-rm="' + i + '" aria-label="Hapus: ' + esc(x.title.id) + '">Hapus</button></li>';
    }).join('') : '<li>Belum ada kabar. Klik "Buat kabar baru" untuk mulai.</li>';
  }

  // ---- writing: one commit, never forced; if someone else saved in between, build on theirs ----
  function commit(message, slug, sha, make) {
    var tries = 0, blobs = null;
    var run = function () {
      return state().then(function (s) {
        var now = s.files.filter(function (f) { return f.path === ROOT + slug + '/post.json'; })[0];
        if ((now ? now.sha : '') !== (sha || '')) throw user('Kabar ini baru saja diubah orang lain. Salin teks Anda, kembali ke daftar, lalu buka lagi.');
        return (blobs ? Promise.resolve(blobs) : make(s)).then(function (b) {
          blobs = b; return api('/git/trees', { method: 'POST', body: { base_tree: s.tree, tree: b } });
        }).then(function (t) { return api('/git/commits', { method: 'POST', body: { message: message, tree: t.sha, parents: [s.commit] } }); })
          .then(function (c) { return api('/git/refs/heads/' + BRANCH, { method: 'PATCH', body: { sha: c.sha, force: false } }).catch(function (e) { if ((e.status === 422 || e.status === 409) && ++tries < 3) return run(); throw e; }); });
      });
    };
    return run();
  }
  function blob(content, encoding) { return api('/git/blobs', { method: 'POST', body: { content: content, encoding: encoding } }).then(function (r) { return r.sha; }); }
  function entry(path, sha) { return { path: path, mode: '100644', type: 'blob', sha: sha }; }

  // ---- form ----
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function edit(x) {
    cur = x ? JSON.parse(JSON.stringify(x)) : { status: 'draft', date: today(), category: 'event', place: '', title: {}, summary: {}, body: {}, photos: [] };
    KEYS.forEach(function (k) { cur[k] = cur[k] || {}; }); cur.old = cur.photos.slice(); lang = 'id';
    $('e-h').textContent = x ? 'Ubah Kabar' : 'Kabar Baru'; $('category').value = cur.category; $('date').value = cur.date; $('place').value = cur.place || ''; $('ok').checked = false;
    $('draft').textContent = x && x.status === 'published' ? 'Tarik dari situs (jadikan draf)' : 'Simpan sebagai draf';
    fill(); photos(); dirty = false; say(''); view('edit');
  }
  function fill() { KEYS.forEach(function (k) { $(k).value = cur[k][lang] || ''; }); document.querySelectorAll('[data-l]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-l') === lang); }); $('l-hint').hidden = lang === 'id'; draw(); }
  function read() { KEYS.forEach(function (k) { cur[k][lang] = $(k).value; }); cur.category = $('category').value; cur.date = $('date').value; cur.place = $('place').value.trim(); }
  function url(p) { return p.url || raw(cur.slug, p.s); }
  function draw() {
    document.querySelectorAll('[data-cnt]').forEach(function (x) { var i = $(x.getAttribute('data-cnt')); x.textContent = i.value.length + ' / ' + i.maxLength; });
    $('prev').innerHTML = '<small>' + esc(CAT[cur.category] + ' · ' + cur.date + (cur.place ? ' · ' + cur.place : '')) + '</small><p class="t">' + esc(cur.title[lang] || 'Judul kabar') + '</p>' + (cur.photos.length ? '<div class="pp">' + cur.photos.map(function (p) { return '<img alt="" src="' + esc(url(p)) + '">'; }).join('') + '</div>' : '') + '<p class="lead">' + esc(cur.summary[lang] || 'Ringkasan') + '</p>' + newsFmt.html(cur.body[lang] || 'Cerita lengkap.');
  }
  function photos() {
    $('photos').innerHTML = cur.photos.map(function (p, i) { return '<li><img alt="Foto ' + (i + 1) + '" src="' + esc(url(p)) + '"><div>' + (i ? '<button type="button" data-first="' + i + '">Jadikan sampul</button>' : '<small>Sampul</small>') + '<button type="button" data-del="' + i + '" aria-label="Hapus foto ' + (i + 1) + '">✕</button></div></li>'; }).join(''); draw();
  }
  // Redrawing on a canvas shrinks the photo and drops its metadata (GPS position, phone model).
  function shrink(img, max) {
    var k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas'), x; c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
    x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height); return { url: c.toDataURL('image/jpeg', .82), w: c.width, h: c.height };
  }
  function add(files) {
    var l = [].slice.call(files), room = MAX - cur.photos.length, bad = [], target = cur; if (l.length > room) say('Maksimal ' + MAX + ' foto. Sisanya tidak ditambahkan.', 'bad');
    l.slice(0, room).reduce(function (q, f) {
      return q.then(function () { return new Promise(function (ok) {
        var u = URL.createObjectURL(f), im = new Image();
        im.onload = function () { var a = shrink(im, 1600), b = shrink(im, 800), n = 'p-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); target.photos.push({ f: n + '.jpg', s: n + '-s.jpg', w: a.w, h: a.h, big: a.url, small: b.url, url: b.url }); URL.revokeObjectURL(u); ok(); };
        im.onerror = function () { bad.push(f.name); URL.revokeObjectURL(u); ok(); }; im.src = u;
      }); });
    }, Promise.resolve()).then(function () { if (cur !== target) return; dirty = true; photos(); if (bad.length) say('Foto ini tidak bisa dibaca: ' + bad.join(', ') + '. Simpan sebagai JPG, lalu coba lagi.', 'bad'); });
  }
  function slugOf(x) { return (x.date + '-' + x.title.id.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')).slice(0, 80).replace(/-$/, ''); }
  function problem(status) {
    var t = function (k, l) { return (cur[k][l] || '').trim(); }, n = { title: 'judul', summary: 'ringkasan', body: 'cerita' }, m = '', nm = { en: 'English', zh: '中文' };
    if (!t('title', 'id')) return 'Isi judul dalam bahasa Indonesia dulu.';
    if (!/^\d{4}-\d\d-\d\d$/.test(cur.date)) return 'Isi tanggal kegiatan.';
    KEYS.forEach(function (k) { if (!m && !t(k, 'id')) m = 'Isi ' + n[k] + ' dalam bahasa Indonesia.'; });
    ['en', 'zh'].forEach(function (l) { var c = KEYS.filter(function (k) { return t(k, l); }).length; if (!m && c && c < 3) m = 'Teks ' + nm[l] + ' belum lengkap. Isi judul, ringkasan dan cerita, atau kosongkan ketiganya.'; });
    if (m) return m;
    if (status === 'published' && !$('ok').checked) return 'Centang dulu kotak pemeriksaan di bagian 3.';
    return '';
  }
  function save(status) {
    if (busy) return; read(); var p = problem(status); if (p) return say(p, 'bad');
    var x = cur, fresh = !x.slug, slug = x.slug || slugOf(x), rev = new Date().toISOString();
    if (fresh && posts.some(function (y) { return y.slug === slug; })) slug = slug.slice(0, 74) + '-' + Date.now().toString(36).slice(-4);
    var clean = function (o) { var r = {}; LANG.forEach(function (l) { if ((o[l] || '').trim()) r[l] = o[l].trim(); }); return r; };
    var post = { status: status, date: x.date, category: x.category, place: x.place, title: clean(x.title), summary: clean(x.summary), body: clean(x.body), photos: x.photos.map(function (q) { var r = { f: q.f, s: q.s, w: q.w, h: q.h }; if (q.alt) r.alt = q.alt; if (q.credit) r.credit = q.credit; return r; }), created: x.created || rev, updated: rev };
    ['links', 'sources', 'ask'].forEach(function (k) { if (x[k]) post[k] = x[k]; });
    lock(true); say('Menyimpan… jangan tutup halaman ini.');
    commit((status === 'draft' ? 'Draft: ' : "What's New: ") + slug, slug, x.sha, function () {
      var out = [];
      return x.photos.filter(function (q) { return q.big; }).reduce(function (q, ph) { return q.then(function () { return Promise.all([blob(ph.big.split(',')[1], 'base64'), blob(ph.small.split(',')[1], 'base64')]); }).then(function (r) { out.push(entry(ROOT + slug + '/' + ph.f, r[0]), entry(ROOT + slug + '/' + ph.s, r[1])); }); }, Promise.resolve())
        .then(function () { x.old.filter(function (o) { return !x.photos.some(function (q) { return q.f === o.f; }); }).forEach(function (o) { out.push(entry(ROOT + slug + '/' + o.f, null), entry(ROOT + slug + '/' + o.s, null)); }); return blob(JSON.stringify(post, null, 2) + '\n', 'utf-8'); })
        .then(function (sha) { out.push(entry(ROOT + slug + '/post.json', sha)); return out; });
    }).then(function () { dirty = false; lock(false); say(''); done(slug, post); }).catch(function (e) { lock(false); say(why(e), 'bad'); });
  }
  function done(slug, post) {
    view('done'); var live = post.status === 'published', link = new URL('../id/whats-new/' + slug + '/', location.href).href, mine = ++pollId, n = 0;
    $('share').hidden = !live; $('d-h').textContent = live ? 'Sedang Diterbitkan' : 'Draf Tersimpan'; $('d-p').textContent = live ? 'Biasanya tampil dalam 2 sampai 3 menit. Anda boleh menutup halaman ini.' : 'Draf tidak tampil di situs. Buka lagi dari daftar untuk menerbitkannya. Kalau sebelumnya sudah terbit, halamannya hilang dalam beberapa menit.';
    if (!live) return;
    $('open').href = link; $('cap').value = post.title.id + '\n\n' + post.summary.id + '\n\nBaca selengkapnya:\n' + link + '\n\nPT Catur Putraharmonis\nWhatsApp +62 811-4150-3957';
    (function look() {
      if (mine !== pollId) return;
      fetch(link + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }).then(function (t) {
        if (mine !== pollId) return;
        if (t.indexOf('data-rev="' + post.updated + '"') > 0) { $('d-h').textContent = 'Sudah Tampil di Situs'; $('d-p').textContent = 'Kabar Anda sudah bisa dibaca pengunjung.'; }
        else if (++n < 40) setTimeout(look, 15000); else $('d-p').textContent = 'Kabar tersimpan, tetapi belum tampil setelah 10 menit. Beri tahu pengelola situs.';
      });
    })();
  }

  // ---- events ----
  $('login').addEventListener('submit', function (e) { e.preventDefault(); token = $('token').value.trim(); say('Memeriksa kode…'); load().then(function () { sessionStorage.setItem('cph-news', token); $('token').value = ''; }).catch(function (x) { say(why(x), 'bad'); }); });
  $('out').addEventListener('click', function () { if (busy || (dirty && !confirm('Perubahan belum disimpan. Tetap keluar?'))) return; dirty = false; sessionStorage.removeItem('cph-news'); token = ''; say(''); view('login'); });
  $('new').addEventListener('click', function () { edit(null); });
  $('back').addEventListener('click', function () { if (dirty && !confirm('Perubahan belum disimpan. Tetap kembali?')) return; dirty = false; load().catch(function (x) { say(why(x), 'bad'); }); });
  $('d-back').addEventListener('click', function () { load().catch(function (x) { say(why(x), 'bad'); }); });
  $('posts').addEventListener('click', function (e) {
    var b = e.target.closest('button'), x; if (!b || busy) return;
    if (b.hasAttribute('data-ed')) return edit(posts[+b.getAttribute('data-ed')]);
    x = posts[+b.getAttribute('data-rm')]; if (!confirm('Hapus "' + x.title.id + '" beserta fotonya?')) return;
    lock(true); say('Menghapus…');
    commit("What's New: remove " + x.slug, x.slug, x.sha, function (s) { return Promise.resolve(s.files.filter(function (f) { return f.path.indexOf(ROOT + x.slug + '/') === 0; }).map(function (f) { return entry(f.path, null); })); })
      .then(function () { return load(); }).then(function () { lock(false); say('Terhapus. Halamannya hilang dari situs dalam beberapa menit.', 'good'); }).catch(function (y) { lock(false); say(why(y), 'bad'); });
  });
  $('form').addEventListener('input', function (e) { if (e.target.id === 'files' || e.target.id === 'ok') return; dirty = true; read(); draw(); });
  $('form').addEventListener('submit', function (e) { e.preventDefault(); save('published'); });
  $('draft').addEventListener('click', function () { save('draft'); });
  document.querySelectorAll('[data-l]').forEach(function (b) { b.addEventListener('click', function () { read(); lang = b.getAttribute('data-l'); fill(); }); });
  document.querySelectorAll('[data-ins]').forEach(function (b) { b.addEventListener('click', function () { var t = $('body'), at = t.value.lastIndexOf('\n', t.selectionStart - 1) + 1; t.setRangeText(b.getAttribute('data-ins'), at, at, 'end'); t.focus(); t.dispatchEvent(new Event('input', { bubbles: true })); }); });
  var OUT = { id: 'Kapan dan di mana kegiatan ini berlangsung?\n\n## Yang kami lakukan\n- \n- \n\n## Hasilnya\nApa yang didapat pelanggan atau peserta?', en: 'When and where did this take place?\n\n## What we did\n- \n- \n\n## The result\nWhat did the customer or participants gain?', zh: '活动的时间和地点？\n\n## 我们做了什么\n- \n- \n\n## 成果\n客户或参与者有何收获？' };
  $('outline').addEventListener('click', function () { var t = $('body'); if (t.value.trim() && !confirm('Ganti cerita yang sudah ditulis dengan kerangka?')) return; t.value = OUT[lang]; t.dispatchEvent(new Event('input', { bubbles: true })); t.focus(); });
  $('files').addEventListener('change', function (e) { add(e.target.files); e.target.value = ''; });
  ['dragover', 'dragleave', 'drop'].forEach(function (v) { $('drop').addEventListener(v, function (e) { e.preventDefault(); $('drop').classList.toggle('over', v === 'dragover'); if (v === 'drop') add(e.dataTransfer.files); }); });
  $('photos').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-del')) cur.photos.splice(+b.getAttribute('data-del'), 1); else cur.photos.unshift(cur.photos.splice(+b.getAttribute('data-first'), 1)[0]); dirty = true; photos(); });
  $('copy').addEventListener('click', function () { navigator.clipboard.writeText($('cap').value).then(function () { say('Teks tersalin.', 'good'); }, function () { $('cap').select(); say('Teks sudah dipilih. Tekan Ctrl+C untuk menyalin.'); }); });
  window.addEventListener('beforeunload', function (e) { if (dirty || busy) e.preventDefault(); });
  if (token) load().catch(function (x) { say(why(x), 'bad'); view('login'); }); else view('login');
})();
