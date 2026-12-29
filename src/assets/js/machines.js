/* Search, machine picker, model picker and the part sequence. Every page works without this file. */
(function () {
  'use strict';
  var d = document, w = window;
  var $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var el = function (tag, cls, text) { var e = d.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  // One place to connect analytics later (design: tracking stays off until CPH gives an analytics ID).
  function track() {}

  /* ---------- Search ---------- */
  var cfgEl = $('#search-cfg'), CFG = cfgEl ? JSON.parse(cfgEl.textContent) : null, load = null;
  function index() { if (!load) load = fetch(CFG.src).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(function (e) { load = null; throw e; }); return load; }
  function near(a, b) { // one letter wrong, missing or extra
    if (Math.abs(a.length - b.length) > 1) return false; var i = 0, j = 0, miss = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++miss > 1) return false; if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; } }
    return miss + (a.length - i) + (b.length - j) <= 1;
  }
  function find(IDX, raw) {
    var q = raw.toLowerCase().trim().replace(/\s+/g, ' '), one = q.replace(/ /g, ''), words = q.split(' ');
    var score = function (r, fuzzy) {
      var t = r[1].toLowerCase(), k = r[4], tc = t.replace(/ /g, '');
      if (t === q || tc === one) return 100; if (t.indexOf(q) === 0 || tc.indexOf(one) === 0) return 80;
      if (/\d/.test(one) && one.length > 2 && tc.indexOf(one) > -1) return 70;
      var ok = words.every(function (x) { return k.indexOf(x) > -1 || (/^[\u4e00-\u9fff]{3,}$/.test(x) && x.split('').every(function (c) { return k.indexOf(c) > -1; })) || (fuzzy && x.length > 4 && /^[a-z]+$/.test(x) && k.split(' ').some(function (y) { return near(x, y); })); });
      if (!ok) return one !== q && /\d/.test(one) && k.replace(/-/g, '').indexOf(one.replace(/-/g, '')) > -1 && !/^\d+(\.\d+)?-\d/.test(one) ? 30 : 0;
      return 40 + (words.every(function (x) { return t.indexOf(x) > -1; }) ? 20 : 0);
    };
    var run = function (fuzzy) { return IDX.map(function (r, i) { return [score(r, fuzzy), i, r]; }).filter(function (x) { return x[0]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }); };
    var out = run(false); return out.length ? out : run(true);
  }
  function waLink(text) { return CFG.wa + encodeURIComponent([CFG.hello, CFG.msg, '- ' + text, '', CFG.site, CFG.company, '', 'Ref: S / ' + text.slice(0, 60) + ' / ' + CFG.lang].join('\n')); }
  function ask(text) { var a = el('a', 'btn btn-wa btn-sm', CFG.ask); a.href = waLink(text); a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('data-wa', ''); return a; }
  if (CFG) $$('[data-search]').forEach(function (f) {
    var inp = $('input', f), out = $('[data-search-out]', f), stat = $('[data-search-n]', f), seq = 0;
    inp.addEventListener('focus', function () { index().catch(function () {}); }, { once: true });
    function show(q) {
      var my = ++seq; if (q.trim().length < 2) { out.hidden = true; out.textContent = ''; stat.textContent = ''; return; }
      index().then(function (IDX) {
        if (my !== seq) return; var hits = find(IDX, q); out.textContent = ''; out.hidden = false;
        var groups = {}, order = []; hits.forEach(function (x) { var g = x[2][0]; if (!groups[g]) { groups[g] = []; order.push(g); } if (groups[g].length < 5) groups[g].push(x[2]); });
        order.forEach(function (g) {
          out.appendChild(el('p', 'sr-g', CFG.g[g]));
          groups[g].forEach(function (r) {
            var a = el('a', 'sr-hit'); a.href = CFG.root + r[3]; a.setAttribute('data-hit', ''); a.appendChild(el('b', '', r[1])); if (r[2]) a.appendChild(el('span', '', r[2])); out.appendChild(a);
            if (r[5]) { var s2 = IDX.find(function (y) { return y[0] === 's' && y[1] === r[5]; }); if (s2 && groups[g].length < 3) { var b = el('a', 'sr-also', CFG.also.replace('{n}', r[5])); b.href = CFG.root + s2[3]; out.appendChild(b); } }
          });
        });
        if (!hits.length) { var n = el('div', 'sr-none'); n.appendChild(el('p', '', CFG.none)); n.appendChild(ask(q.trim())); out.appendChild(n); track('search_none', q); }
        stat.textContent = CFG.found.replace('{n}', hits.length);
      }, function () { if (my !== seq) return; out.textContent = ''; out.hidden = false; var n = el('div', 'sr-none'); n.appendChild(el('p', '', CFG.err)); n.appendChild(ask(q.trim())); out.appendChild(n); });
    }
    inp.addEventListener('input', function () { show(inp.value); });
    inp.addEventListener('focus', function () { if (inp.value.trim()) show(inp.value); });
    f.addEventListener('submit', function (e) { e.preventDefault(); var a = $('a[data-hit]', out); if (!out.hidden && a) a.click(); else if (inp.value.trim()) show(inp.value); else inp.focus(); });
    f.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !f.closest('#search-panel')) { out.hidden = true; inp.focus(); return; }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; var a = $$('a', out); if (!a.length || out.hidden) return; e.preventDefault();
      var i = a.indexOf(d.activeElement) + (e.key === 'ArrowDown' ? 1 : -1); if (i < 0) inp.focus(); else a[Math.min(i, a.length - 1)].focus();
    });
    d.addEventListener('click', function (e) { if (!f.contains(e.target)) out.hidden = true; });
  });
  var opener = $('[data-search-open]'), panel = $('#search-panel');
  if (opener && panel) {
    var toggle = function (v) { panel.hidden = !v; opener.setAttribute('aria-expanded', v ? 'true' : 'false'); if (v) $('input', panel).focus(); else opener.focus(); };
    opener.addEventListener('click', function () { d.body.classList.remove('menu-open'); toggle(panel.hidden); });
    $('[data-search-close]', panel).addEventListener('click', function () { toggle(false); });
    d.addEventListener('keydown', function (e) { if (panel.hidden ? (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(d.activeElement.tagName)) : e.key === 'Escape') { e.preventDefault(); toggle(panel.hidden); } });
  }

  /* ---------- Homepage: pick a machine in place ---------- */
  $$('[data-mc]').forEach(function (box) {
    var tabs = $$('[data-mc-tab]', box);
    function pick(b, focus) { tabs.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1; $('#mc-' + x.getAttribute('data-mc-tab')).hidden = !on; }); if (focus) b.focus(); var l = b.parentNode.parentNode; if (l.scrollWidth > l.clientWidth) l.scrollTo({ left: b.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' }); }
    tabs.forEach(function (b, i) { b.addEventListener('click', function () { pick(b); }); b.addEventListener('keydown', function (e) { var k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); pick(tabs[(i + k + tabs.length) % tabs.length], true); } }); });
  });

  /* ---------- Machine page: model picker, kept in the address ---------- */
  $$('[data-machine]').forEach(function (box) {
    var btns = $$('[data-model]', box); if (!btns.length) return; var fab = $('[data-fab]');
    function pick(b, push) {
      var k = b.getAttribute('data-model'); btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      $$('[data-stage]', box).forEach(function (x) { x.hidden = x.getAttribute('data-stage') !== k; }); $$('[data-tires]', box).forEach(function (x) { x.hidden = x.getAttribute('data-tires') !== k; });
      $$('[data-list-wa]', box).concat(fab || []).forEach(function (a) { a.href = b.getAttribute('data-href'); });
      if (push) { var u = new URL(location.href); u.searchParams.set('model', k); history.replaceState(null, '', u); $$('[data-lang-link]').forEach(function (a) { a.href = a.href.split('?')[0] + u.search; }); track('model', k); }
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { pick(b, true); }); });
    var want = new URLSearchParams(location.search).get('model'), hit = btns.filter(function (b) { return b.getAttribute('data-model') === want; })[0]; if (hit) pick(hit, false);
  });

  /* ---------- Part sequence: pre-rendered frames follow the scroll ---------- */
  $$('[data-part]').forEach(function (sec) {
    var c = navigator.connection || {}, steps = $$('[data-step]', sec); if (reduce || c.saveData || /2g/.test(c.effectiveType || '') || !('IntersectionObserver' in w)) return;
    var cv = $('canvas', sec), g = cv.getContext('2d'), small = w.innerWidth < 760, n = +sec.getAttribute(small ? 'data-nm' : 'data-nd'), dir = sec.getAttribute('data-src') + (small ? 'm/' : 'd/'), im = [], last = -1, ready = false;
    sec.classList.add('is-live');
    function draw(i) { while (i > 0 && !(im[i] && im[i].complete && im[i].naturalWidth)) i--; var x = im[i]; if (!x || !x.complete || !x.naturalWidth || i === last) return; last = i; if (cv.width !== x.naturalWidth) { cv.width = x.naturalWidth; cv.height = x.naturalHeight; } g.clearRect(0, 0, cv.width, cv.height); g.drawImage(x, 0, 0); if (!ready) { ready = true; sec.classList.add('is-drawn'); } }
    function at() { var r = sec.getBoundingClientRect(), run = r.height - w.innerHeight, p = Math.max(0, Math.min(1, -r.top / run)); var t = Math.min(1, p * 1.12); draw(Math.round(t * (n - 1))); var s = t < .06 ? 0 : t < .4 ? (t < .2 ? 0 : 1) : t < .68 ? 1 : t < .84 ? 2 : 3; steps.forEach(function (x, i) { x.classList.toggle('on', i === s); x.classList.toggle('past', i < s); }); }
    new IntersectionObserver(function (e, o) { if (!e[0].isIntersecting) return; o.disconnect(); for (var i = 0; i < n; i++) { im[i] = new Image(); im[i].onload = at; im[i].src = dir + (i < 10 ? '0' : '') + i + '.webp'; } w.addEventListener('scroll', at, { passive: true }); at(); }, { rootMargin: '60% 0px' }).observe(sec);
  });
})();
