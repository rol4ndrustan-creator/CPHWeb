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

  /* ---------- Machine page: tire size picker, kept in the address ---------- */
  $$('[data-machine]').forEach(function (box) {
    var btns = $$('[data-model]', box); if (!btns.length) return; var fab = $('[data-fab]');
    function pick(b, push) {
      var k = b.getAttribute('data-model'); btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      $$('[data-stage]', box).forEach(function (x) { x.hidden = x.getAttribute('data-stage') !== k; }); $$('[data-tires]', box).forEach(function (x) { x.hidden = x.getAttribute('data-tires') !== k; });
      $$('[data-list-wa]', box).concat(fab || []).forEach(function (a) { a.href = b.getAttribute('data-href'); });
      if (push) { var u = new URL(location.href); u.searchParams.set('size', k); history.replaceState(null, '', u); $$('[data-lang-link]').forEach(function (a) { a.href = a.href.split('?')[0] + u.search; }); track('size', k); }
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { pick(b, true); }); });
    var want = new URLSearchParams(location.search).get('size'), hit = btns.filter(function (b) { return b.getAttribute('data-model') === want; })[0]; if (hit) pick(hit, false);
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

  /* ---------- Industry stage: scenes change on their own until the visitor takes over ---------- */
  var saver = (navigator.connection || {}).saveData;
  // A 3D model as a row of frames: sweeps once when it appears, then follows the slider or a drag.
  function turner(box) {
    var view = $('.st-view', box), cv = $('canvas', box), g = cv.getContext('2d'), inp = $('[data-turn-in]', box), dots = $$('[data-at]', box).map(function (x) { return [x, JSON.parse(x.getAttribute('data-at'))]; });
    var small = w.innerWidth < 760, n = +box.getAttribute(small ? 'data-nm' : 'data-nd'), dir = box.getAttribute('data-src') + (small ? 'm/' : 'd/'), im = null, raf = 0, last = -1, got = 0;
    function draw(p) {
      if (!im) return; var i = Math.round(p * (n - 1)), x = im[i]; if (!x || !x.complete || !x.naturalWidth || i === last) return; last = i;
      if (cv.width !== x.naturalWidth) { cv.width = x.naturalWidth; cv.height = x.naturalHeight; } g.clearRect(0, 0, cv.width, cv.height); g.drawImage(x, 0, 0); view.classList.add('is-drawn');
      var t = i / (n - 1); dots.forEach(function (d) { [0, 1].forEach(function (a) { var A = d[1][0][a], B = d[1][1][a], E = d[1][2][a]; d[0].style[a ? 'top' : 'left'] = (A * (1 - t) * (1 - 2 * t) + 4 * B * t * (1 - t) + E * t * (2 * t - 1)) + '%'; }); });
    }
    function set(p) { p = Math.max(0, Math.min(1, p)); inp.value = p * 100; draw(p); }
    function sweep() { var t0 = 0; cancelAnimationFrame(raf); (function f(t) { if (!t0) t0 = t; var q = Math.min(1, (t - t0) / 4600); set((1 - Math.cos(q * Math.PI)) / 2); if (q < 1) raf = requestAnimationFrame(f); })(performance.now()); }
    function load(then) { if (im) { if (got >= n) then(); return; } if (!n) return; im = []; for (var i = 0; i < n; i++) { im[i] = new Image(); im[i].onload = im[i].onerror = function () { if (++got === n) then(); }; im[i].src = dir + (i < 10 ? '0' : '') + i + '.webp'; } }
    var halt = function () { cancelAnimationFrame(raf); };
    inp.addEventListener('input', function () { halt(); load(function () { draw(inp.value / 100); }); draw(inp.value / 100); });
    var x0 = null, p0 = 0; view.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; halt(); load(function () {}); x0 = e.clientX; p0 = inp.value / 100; if (view.setPointerCapture) view.setPointerCapture(e.pointerId); });
    view.addEventListener('pointermove', function (e) { if (x0 !== null) set(p0 + (e.clientX - x0) / view.clientWidth); }); ['pointerup', 'pointercancel'].forEach(function (k) { view.addEventListener(k, function () { x0 = null; }); });
    return { go: function () { if (!reduce && !saver) load(sweep); }, stop: halt };
  }
  $$('[data-ind-stage]').forEach(function (st) {
    var btn = $$('[data-st]', st), sc = $$('[data-scene]', st), pause = $('[data-st-pause]', st), cur = 0, timer = 0, on = false, auto = !reduce && !saver && sc.length > 1;
    var turns = sc.map(function (x) { var b = $('[data-turn]', x); return b ? turner(b) : null; });
    function next() { clearTimeout(timer); if (auto && on) timer = setTimeout(function () { show((cur + 1) % sc.length); }, 6500); }
    function show(k) {
      if (turns[cur]) turns[cur].stop(); cur = k; btn.forEach(function (b, j) { b.setAttribute('aria-pressed', j === k); }); sc.forEach(function (x, j) { x.hidden = j !== k; x.classList.remove('is-in'); }); void sc[k].offsetWidth; sc[k].classList.add('is-in');
      var bar = btn[k].parentNode; bar.scrollLeft = btn[k].offsetLeft - bar.clientWidth / 2 + btn[k].offsetWidth / 2; if (turns[k]) turns[k].go(); next();
    }
    function hold() { auto = false; clearTimeout(timer); mark(); }
    function mark() { pause.classList.toggle('is-off', !auto); pause.setAttribute('aria-label', pause.getAttribute(auto ? 'data-stop' : 'data-play')); }
    sc.forEach(function (x) { $$('[data-pt]', x).forEach(function (b) { b.addEventListener('click', function () { var n = b.getAttribute('data-pt'); $$('[data-pt]', x).forEach(function (y) { y.setAttribute('aria-pressed', y.getAttribute('data-pt') === n); }); $$('.pp', x).forEach(function (y) { y.classList.toggle('on', y.id === b.getAttribute('aria-controls')); }); }); }); });
    pause.hidden = reduce || sc.length < 2; mark();
    pause.addEventListener('click', function () { auto = !auto; mark(); next(); });
    btn.forEach(function (b, k) { b.addEventListener('click', function () { hold(); show(k); }); });
    st.addEventListener('pointerdown', function (e) { if (e.target !== pause && !pause.contains(e.target)) hold(); }); st.addEventListener('focusin', function (e) { if (e.target !== pause) hold(); });
    if (!('IntersectionObserver' in w)) return;
    var fresh = true; new IntersectionObserver(function (es) { var was = on; on = es[es.length - 1].isIntersecting; if (on && !was) { if (fresh) { fresh = false; show(cur); } else next(); } if (!on) { clearTimeout(timer); if (turns[cur]) turns[cur].stop(); } }, { threshold: .15 }).observe(st);
  });
})();
