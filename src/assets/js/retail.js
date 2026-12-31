// Toko brand guides: fitment search and size comparison. Strings come from data attributes
// written by the page in its own language. No dependencies.
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const swap = (fn) => (!reduce && document.startViewTransition ? document.startViewTransition(fn) : fn());
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));

  // Segment switcher on the range page: one segment's patterns at a time. Without JS all show.
  const segs = document.querySelector('[data-segs]');
  if (segs) {
    const tabs = [...segs.querySelectorAll('[data-seg]')];
    const panels = [...document.querySelectorAll('[data-seg-panel]')];
    const show = (key, scroll) => {
      if (!panels.some((p) => p.dataset.segPanel === key)) return;
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.seg === key)));
      panels.forEach((p) => { p.hidden = p.dataset.segPanel !== key; });
      if (scroll) segs.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    tabs.forEach((t) => t.addEventListener('click', (e) => { e.preventDefault(); show(t.dataset.seg); history.replaceState(null, '', `#${t.dataset.seg}`); }));
    panels.forEach((p) => p.removeAttribute('data-off'));
    show(location.hash.slice(1) || tabs[0].dataset.seg, !!location.hash);
  }

  // "Choose by what the customer wants": tabs with a sliding marker; the tyre rolls in on change.
  document.querySelectorAll('[data-needs]').forEach((root) => {
    const tabs = [...root.querySelectorAll('[data-nd]')];
    const panels = [...root.querySelectorAll('[data-nd-panel]')];
    const bar = root.querySelector('.nd-bar');
    root.classList.add('nd-on');
    let cur = -1;
    const place = (b) => { bar.style.setProperty('--x', `${b.offsetLeft}px`); bar.style.setProperty('--w', `${b.offsetWidth}px`); };
    const show = (i, focus) => {
      if (i === cur) return;
      const dir = i > cur ? 1 : -1; cur = i;
      tabs.forEach((b, k) => { const on = k === i; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
      panels.forEach((p, k) => { p.hidden = k !== i; p.classList.remove('nd-in'); });
      const p = panels[i]; p.style.setProperty('--dir', dir); void p.offsetWidth; p.classList.add('nd-in');
      place(tabs[i]);
      if (focus) tabs[i].focus();
      const sc = tabs[i].parentNode; if (sc.scrollWidth > sc.clientWidth) sc.scrollTo({ left: tabs[i].offsetLeft - 16, behavior: 'smooth' });
    };
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => show(i));
      b.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); show((i + d + tabs.length) % tabs.length, true); } });
    });
    show(0);
    window.addEventListener('resize', () => place(tabs[cur]));
  });

  // Play an animation once when the element scrolls into view.
  const onView = (el, fn, th = 0.35) => {
    if (reduce || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: th });
    io.observe(el);
  };
  const ease = (k) => 1 - Math.pow(1 - k, 3);

  // Leaflet radar: grows from the 100 line to the pattern's values.
  document.querySelectorAll('[data-radar]').forEach((fig) => {
    const shape = fig.querySelector('[data-rd-shape]');
    const dots = [...fig.querySelectorAll('[data-rd-dot]')];
    const parse = (x) => x.split(' ').map((p) => p.split(',').map(Number));
    const A = parse(fig.dataset.base); const B = parse(fig.dataset.to);
    const at = (k) => A.map(([x, y], i) => [x + (B[i][0] - x) * k, y + (B[i][1] - y) * k]);
    const draw = (k) => { const P = at(k); shape.setAttribute('points', P.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')); dots.forEach((d, i) => { d.setAttribute('cx', P[i][0]); d.setAttribute('cy', P[i][1]); }); };
    if (reduce || !('IntersectionObserver' in window)) return;
    draw(0); fig.classList.add('rd-wait');
    onView(fig, () => {
      fig.classList.remove('rd-wait'); fig.classList.add('rd-go');
      const t0 = performance.now();
      const step = (now) => { const k = Math.min(1, (now - t0) / 1300); draw(ease(k)); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  });

  // Bars and the ST–AT–MT scale animate in when seen.
  document.querySelectorAll('[data-bars], [data-scale]').forEach((el) => { if (reduce || !('IntersectionObserver' in window)) return; el.classList.add('anim-wait'); onView(el, () => el.classList.replace('anim-wait', 'anim-go')); });

  // Feature → function → benefit stepper.
  document.querySelectorAll('[data-ffb]').forEach((root) => {
    const tabs = [...root.querySelectorAll('[data-ffb-t]')];
    const panels = [...root.querySelectorAll('[data-ffb-p]')];
    root.classList.add('ffb-on');
    const show = (i, focus) => {
      tabs.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      panels.forEach((p, k) => { p.hidden = k !== i; p.classList.remove('ffb-in'); });
      void panels[i].offsetWidth; panels[i].classList.add('ffb-in');
      if (focus) tabs[i].focus();
    };
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => show(i));
      b.addEventListener('keydown', (e) => { const d = ['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : ['ArrowLeft', 'ArrowUp'].includes(e.key) ? -1 : 0; if (d) { e.preventDefault(); show((i + d + tabs.length) % tabs.length, true); } });
    });
    show(0);
  });

  // Sidewall decoder: tap a part of the size; it plays through the parts once when first seen.
  const decEl = document.querySelector('[data-dec]');
  if (decEl) {
    const C = JSON.parse(decEl.dataset.dec);
    const code = decEl.querySelector('[data-dec-code]');
    const arc = decEl.querySelector('[data-dec-arc]');
    const diag = decEl.querySelector('[data-dec-diag]');
    const kEl = decEl.querySelector('[data-dec-k]'); const big = decEl.querySelector('[data-dec-big]'); const tEl = decEl.querySelector('[data-dec-t]');
    const card = decEl.querySelector('.dec-card');
    const exs = [...decEl.querySelectorAll('[data-dec-ex]')];
    let size = null; let cur = 'w'; let timer = null;
    const ORDER = ['w', 'a', 'c', 'r', 'l', 's'];
    const parse = (x) => { const m = x.match(/^(\d{3})\/(\d{2})\s*(Z?R)(\d{2})\s*(\d{2,3})([A-Z])$/); return m && { w: m[1], a: m[2], c: m[3], r: m[4], l: m[5], s: m[6] }; };
    const segs = (z) => [['w', z.w], ['', '/'], ['a', z.a], ['', ' '], ['c', z.c], ['r', z.r], ['', ' '], ['l', z.l], ['s', z.s]];
    const vars = (z) => { const kg = C.li[z.l] || '?'; return { w: z.w, a: z.a, h: Math.round((z.w * z.a) / 100), r: z.r, kg, kg4: typeof kg === 'number' ? (kg * 4).toLocaleString() : '?', kmh: C.sp[z.s] || '?' }; };
    const select = (part, user) => {
      if (user && timer) { clearInterval(timer); timer = null; }
      cur = part;
      code.querySelectorAll('[data-part]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.part === part)));
      arc.querySelectorAll('tspan').forEach((t) => t.classList.toggle('on', t.dataset.p === part));
      diag.setAttribute('class', `dec-diag on-${part}`);
      const v = vars(size);
      kEl.textContent = C.parts[part][0]; big.textContent = size[part];
      tEl.textContent = fill(C.parts[part][1], v);
      card.classList.remove('dec-in'); void card.offsetWidth; card.classList.add('dec-in');
    };
    const load = (x) => {
      size = parse(x);
      exs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.decEx === x)));
      const ss = segs(size);
      code.innerHTML = ss.map(([p, v]) => (p ? `<button type="button" class="mono" data-part="${p}" aria-pressed="false" aria-label="${esc(C.parts[p][0])} ${esc(v)}">${esc(v)}</button>` : `<span aria-hidden="true">${v === ' ' ? '&nbsp;' : esc(v)}</span>`)).join('');
      arc.innerHTML = ss.map(([p, v]) => `<tspan${p ? ` data-p="${p}"` : ''}>${v === ' ' ? '&#160;' : esc(v)}</tspan>`).join('');
      select(cur);
    };
    code.addEventListener('click', (e) => { const b = e.target.closest('[data-part]'); if (b) select(b.dataset.part, true); });
    exs.forEach((b) => b.addEventListener('click', () => { if (timer) { clearInterval(timer); timer = null; } load(b.dataset.decEx); }));
    load(exs[0].dataset.decEx);
    onView(decEl, () => { let i = 0; timer = setInterval(() => { i += 1; if (i >= ORDER.length) { clearInterval(timer); timer = null; select('w'); return; } select(ORDER[i]); }, 1700); }, 0.5);
  }

  // Load index and speed symbol lookups.
  const liL = document.querySelector('[data-li-look]');
  if (liL) {
    const C = JSON.parse(decEl ? decEl.dataset.dec : '{"li":{}}');
    const r = liL.querySelector('[data-li-in]');
    const run = () => { const kg = C.li[r.value]; liL.querySelector('[data-li-n]').textContent = r.value; liL.querySelector('[data-li-kg]').textContent = `${kg} kg`; liL.querySelector('[data-li-bar]').style.setProperty('--v', (kg / 1550).toFixed(3)); };
    r.addEventListener('input', run); run();
  }
  const spL = document.querySelector('[data-sp-look]');
  if (spL) {
    const C = JSON.parse(decEl ? decEl.dataset.dec : '{"sp":{}}');
    const bs = [...spL.querySelectorAll('[data-sp]')];
    const set = (k) => {
      const v = C.sp[k]; const f = Math.min(1, v / 300);
      bs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sp === k)));
      spL.querySelector('[data-sp-kmh]').textContent = v;
      spL.querySelector('[data-sp-arc]').style.setProperty('--v', (f * 100).toFixed(1));
      spL.querySelector('[data-sp-needle]').style.setProperty('--deg', `${(-90 + f * 180).toFixed(1)}deg`);
    };
    bs.forEach((b) => b.addEventListener('click', () => set(b.dataset.sp)));
    set('V');
  }

  // Code explainers: a row of codes, one explanation at a time.
  document.querySelectorAll('[data-xp]').forEach((root) => {
    const ks = [...root.querySelectorAll('[data-xp-k]')]; const ps = [...root.querySelectorAll('[data-xp-p]')];
    root.classList.add('xp-on');
    const show = (i, focus) => { ks.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; }); ps.forEach((p, k) => { p.hidden = k !== i; p.classList.remove('xp-in'); }); void ps[i].offsetWidth; ps[i].classList.add('xp-in'); if (focus) ks[i].focus(); };
    ks.forEach((b, i) => { b.addEventListener('click', () => show(i)); b.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); show((i + d + ks.length) % ks.length, true); } }); });
    show(0);
  });

  // Tyre anatomy: pick a layer, or take the tyre apart.
  const an = document.querySelector('[data-an]');
  if (an) {
    const ks = [...an.querySelectorAll('[data-an-k]')]; const ps = [...an.querySelectorAll('[data-an-p]')];
    const x = an.querySelector('[data-an-x]');
    an.classList.add('an-on');
    const show = (k, focus) => {
      an.dataset.on = k;
      ks.forEach((b) => { const on = b.dataset.anK === k; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
      ps.forEach((p) => { p.hidden = p.dataset.anP !== k; p.classList.remove('an-in'); });
      const p = ps.find((y) => y.dataset.anP === k); void p.offsetWidth; p.classList.add('an-in');
    };
    ks.forEach((b, i) => {
      b.addEventListener('click', () => show(b.dataset.anK));
      b.addEventListener('keydown', (e) => { const d = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0; if (d) { e.preventDefault(); show(ks[(i + d + ks.length) % ks.length].dataset.anK, true); } });
    });
    an.querySelectorAll('[data-ly]').forEach((g) => g.addEventListener('click', () => show(g.dataset.ly)));
    x.addEventListener('click', () => { const on = !an.classList.contains('an-apart'); an.classList.toggle('an-apart', on); x.setAttribute('aria-pressed', String(on)); x.querySelector('span').textContent = on ? x.dataset.b : x.dataset.a; });
    const target = location.hash && document.getElementById(location.hash.slice(1));
    const host = target && target.closest('[data-an-p]');
    show(host ? host.dataset.anP : 'tread');
    if (target && target.tagName === 'DETAILS') { target.open = true; setTimeout(() => target.scrollIntoView({ block: 'center' }), 50); }
    // Play the take-apart once when the drawing is first seen.
    onView(an, () => { an.classList.add('an-apart'); setTimeout(() => { if (x.getAttribute('aria-pressed') !== 'true') an.classList.remove('an-apart'); }, 1600); }, 0.5);
  }

  // Fitment table filter
  const ctl = document.querySelector('[data-fit-controls]');
  if (ctl) {
    const q = ctl.querySelector('[data-q]');
    const make = ctl.querySelector('[data-make]');
    const rows = [...document.querySelectorAll('[data-list] tbody tr')];
    const table = document.querySelector('[data-list]');
    const count = document.querySelector('[data-count]');
    const empty = document.querySelector('[data-empty]');
    const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();
    const run = () => {
      const terms = norm(q.value).replace(/\s*\/\s*/g, '/').split(' ').filter(Boolean);
      const m = make.value;
      rows.forEach((r) => { r.hidden = !((!m || r.dataset.make === m) && terms.every((x) => r.dataset.text.includes(x))); });
      const n = rows.filter((r) => !r.hidden).length;
      count.textContent = fill(ctl.dataset.countT, { n });
      empty.hidden = n > 0;
      table.hidden = n === 0;
    };
    q.addEventListener('input', run);
    make.addEventListener('change', run);
    const p = new URLSearchParams(location.search).get('q');
    if (p) { q.value = p; run(); }
  }

  // Size comparison
  const calc = document.querySelector('[data-size-calc]');
  if (calc) {
    const T = JSON.parse(calc.dataset.t);
    const a = calc.querySelector('[data-a]');
    const b = calc.querySelector('[data-b]');
    const out = calc.querySelector('[data-out]');
    const parse = (s) => {
      const m = s.toUpperCase().replace(/\s/g, '').match(/^(?:LT)?(\d{3})\/(\d{2})Z?R(\d{2})/);
      if (!m) return null;
      const w = +m[1]; const side = (w * +m[2]) / 100;
      return { w, side, dia: +m[3] * 25.4 + 2 * side };
    };
    const run = () => {
      const x = parse(a.value); const y = parse(b.value);
      out.innerHTML = '';
      if (!x || !y) { out.textContent = T.bad; return; }
      const d = ((y.dia - x.dia) / x.dia) * 100;
      const ok = true; // no pass/fail verdict: the limit depends on the car maker
      const t = document.createElement('table');
      t.className = 'rt-table';
      const hr = document.createElement('tr');
      ['', calc.dataset.orig, calc.dataset.next].forEach((v, i) => { const c = document.createElement('th'); c.scope = 'col'; c.textContent = v; if (i) c.className = 'num'; hr.appendChild(c); });
      const th = document.createElement('thead'); th.appendChild(hr); t.appendChild(th);
      const tb = document.createElement('tbody');
      [[T.dia, x.dia, y.dia], [T.side, x.side, y.side], [T.width, x.w, y.w]].forEach(([k, v1, v2]) => {
        const tr = document.createElement('tr');
        [k, `${v1.toFixed(0)} mm`, `${v2.toFixed(0)} mm`].forEach((v, i) => { const c = document.createElement(i ? 'td' : 'th'); if (!i) c.scope = 'row'; c.textContent = v; if (i) c.className = 'num mono'; tr.appendChild(c); });
        tb.appendChild(tr);
      });
      t.appendChild(tb);
      const p = document.createElement('p');
      p.className = ok ? 'rt-ok' : 'rt-warn';
      p.textContent = `${fill(T.diff, { d: (d > 0 ? '+' : '') + d.toFixed(1) })} ${fill(T.speed, { v: (100 * (1 + d / 100)).toFixed(0) })}`;
      const R = 64; const k = R / Math.max(x.dia, y.dia);
      const vis = document.createElement('div'); vis.className = 'rt-calc-vis';
      vis.innerHTML = `<svg viewBox="0 0 160 160" aria-hidden="true"><circle class="c-a" cx="80" cy="80" r="${(x.dia * k).toFixed(1)}"/><circle class="c-a-rim" cx="80" cy="80" r="${(x.dia * k - x.side * k * 2).toFixed(1)}"/><circle class="c-b" cx="80" cy="80" r="${(y.dia * k).toFixed(1)}"/><circle class="c-b-rim" cx="80" cy="80" r="${(y.dia * k - y.side * k * 2).toFixed(1)}"/></svg><p><i class="c-a"></i>${calc.dataset.orig}<i class="c-b"></i>${calc.dataset.next}</p>`;
      out.append(vis, t, p);
    };
    a.addEventListener('input', run);
    b.addEventListener('input', run);
    run();
  }

  // Car finder: Mobil's oil, the Dunlop/Falken tyres, the battery and Aspira parts for one car.
  // Data from the page's JSON block (finder.js).
  document.querySelectorAll('[data-finder]').forEach((root) => {
    const D = JSON.parse(root.querySelector('[data-fd-data]').textContent);
    const t = D.t;
    const q = root.querySelector('[data-fd-q]');
    const clear = root.querySelector('[data-fd-clear]');
    const list = root.querySelector('[data-fd-list]');
    const out = root.querySelector('[data-fd-result]');
    const mk = root.querySelector('[data-fd-make]');
    const md = root.querySelector('[data-fd-model]');
    const key = (c) => `${c.k}|${c.m}`;
    const norm = (x) => x.toLowerCase().replace(/[-()]/g, '').replace(/\s+/g, ' ').trim();
    D.cars.forEach((c) => { c.s = norm(`${c.k} ${c.m}`); });
    // Suggestions under the search box: at most 8, arrow keys to move, Enter to open.
    let hits = []; let at = -1;
    const mark = () => list.querySelectorAll('[data-car]').forEach((b, i) => b.classList.toggle('on', i === at));
    const showList = (cars) => {
      hits = cars.slice(0, 8); at = hits.length ? 0 : -1;
      list.hidden = false;
      list.innerHTML = hits.length ? `<ul class="fd-sug">${hits.map((c, i) => `<li><button type="button" tabindex="-1" data-car="${esc(key(c))}" style="--i:${i}"><span><small>${esc(c.k)}</small>${esc(c.m)}</span>${c.a ? '<i class="fd-has-oil" aria-hidden="true"></i>' : ''}</button></li>`).join('')}</ul>` : `<p class="fd-none">${esc(t.none.replace('{q}', q.value))}</p>`;
      mark();
    };
    const fillModels = (m, sel) => {
      md.innerHTML = md.options[0].outerHTML;
      md.disabled = !m;
      if (m) D.cars.filter((c) => c.k === m).sort((x, y) => x.m.localeCompare(y.m)).forEach((c) => { const o = new Option(c.m, key(c)); md.add(o); });
      md.value = sel || '';
    };
    const oilCard = (slug, label, i) => { const o = D.oils[slug]; return `<a class="fd-pick lb-${o.tone}" href="${o.h}" style="--i:${i}"><span class="fd-pick-img"><img src="${o.i}" alt=""></span><span><small>${esc(label)}</small><strong>${esc(o.n.replace(` ${o.v}`, ''))}</strong><b class="mono">${esc(o.v)}</b></span></a>`; };
    const waLink = (c) => {
      const oil = c.a ? c.a.map((s) => D.oils[s].n).join(' / ') : '';
      const ty = (c.t || []).slice(0, 1).map((x) => `${D.tyres[x.s].n} ${x.z.join(', ')}`).join('');
      const bt = (c.bt || []).slice(0, 1).map((i) => { const b = (D.x.bats[i] || []); return b[3] && b[3][0] ? `${D.x.brands[b[0]].n} ${b[3][0][1]}` : ''; }).join('');
      const lines = [...t.wa.lines, `- ${t.wa.car}: ${c.k} ${c.m}${c.y ? ` (${c.y})` : ''}`, oil ? `- ${t.wa.oil}: ${oil}` : null, ty ? `- ${t.wa.tyre}: ${ty}` : null, bt ? `- ${t.wa.battery}: ${bt}` : null, (c.p || []).length ? `- ${t.wa.parts}: ` : null, ...t.wa.tail].filter((x) => x !== null);
      return t.wa.base + encodeURIComponent(lines.join('\n'));
    };
    const X = D.x || { bats: [], ab: [], parts: [], cats: [], urls: [], brands: [], pUrl: {} };
    const batHtml = (c) => {
      const rows = (c.bt || []).map((i) => X.bats[i]);
      const ab = (c.ab || []).map((i) => X.ab[i]);
      if (!rows.length && !ab.length) return `<p class="fd-none">${esc(t.noBat)}</p>`;
      const opt = ([col, type, ah, u]) => `<span class="fd-bt-o"><small>${esc(t.batCol[col] || col)}</small>${u >= 0 ? `<a class="mono" href="${X.urls[u]}">${esc(type)}</a>` : `<b class="mono">${esc(type)}</b>`}${ah ? ` <small>${ah} Ah</small>` : ''}</span>`;
      const li = ([b, m, y, o], i) => `<li style="--i:${i}"><p><a href="${X.brands[b].h}?q=${encodeURIComponent(m)}">${esc(X.brands[b].n)}</a> · ${esc(m)}${y ? ` <span class="mono">${esc(y)}</span>` : ''}</p><div>${o.map(opt).join('')}</div></li>`;
      return `${rows.length ? `<ul class="fd-bats">${rows.slice(0, 3).map(li).join('')}</ul>${rows.length > 3 ? `<details class="fd-more"><summary>${esc(t.moreBat.replace('{n}', rows.length - 3))}</summary><ul class="fd-bats">${rows.slice(3).map(li).join('')}</ul></details>` : ''}` : ''}
        ${ab.length ? `<p class="fd-alt"><span>${esc(t.batAspira)}</span>${ab.map(([ty, ah, r]) => `<a href="${X.abUrl}">${esc(ty)} · ${ah} Ah <small>${esc(r.join(' / '))}</small></a>`).join('')}</p>` : ''}
        <p class="fd-note">${esc(t.batCheck)}</p>`;
    };
    const partsHtml = (c) => {
      const rows = (c.p || []).map((i) => X.parts[i]);
      if (!rows.length) return '';
      const byCat = new Map(); rows.forEach((r) => { if (!byCat.has(r[0])) byCat.set(r[0], []); byCat.get(r[0]).push(r); });
      return `<details class="fd-parts"><summary><span class="fd-parts-n mono">${rows.length}</span>${esc(t.partsN.replace('{n}', rows.length))}<span class="fd-parts-cats">${[...byCat.keys()].map((k) => esc(X.cats[k])).join(' · ')}</span></summary>
        <div class="fd-parts-in">${[...byCat].map(([k, list]) => `<section><h5><a href="${X.pUrl[k] || '#'}">${esc(X.cats[k])}</a></h5><ul>${list.map(([, sku, oe, m]) => `<li><b class="mono">${esc(sku)}</b>${oe ? `<small class="mono">${esc(t.oe)} ${esc(oe)}</small>` : ''}<span>${esc(m)}</span></li>`).join('')}</ul></section>`).join('')}</div>
        <p class="fd-note">${esc(t.partsNote)}</p></details>`;
    };
    const render = (c, scroll) => {
      const oil = c.a ? `${c.a.map((s, i) => oilCard(s, c.a.length > 1 ? `${t.first} · ${t.either}` : t.first, i)).join('')}${c.b && c.b.length ? `<p class="fd-alt"><span>${esc(t.second)}</span>${c.b.map((s) => `<a href="${D.oils[s].h}">${esc(D.oils[s].n)}</a>`).join('')}</p>` : ''}` : `<p class="fd-none">${esc(t.noOil)}</p>`;
      // Tyres by factory size: patterns Dunlop lists for this car first, then every other brand we stock in that size.
      const sizes = [...new Set((c.t || []).flatMap((x) => x.z))].slice(0, 3);
      const tyChip = (slug) => { const p = D.tyres[slug]; return p ? `<a class="fd-ty" href="${p.h}">${p.i ? `<img src="${p.i}" alt="" loading="lazy">` : `<i class="fd-ty-b">${esc(p.b.slice(0, 1))}</i>`}<span><small>${esc(p.b)}</small>${esc(p.n.replace(`${p.b} `, '').replace(/^Dunlop /, ''))}</span></a>` : ''; };
      // Tyres: one factory size at a time (size pills), patterns Dunlop lists for the car first, one per brand.
      const tyFor = (z) => {
        const first = (c.t || []).filter((x) => x.z.includes(z)).map((x) => x.s);
        const pool = [...first, ...((D.ts || {})[z] || []).filter((x) => !first.includes(x))].filter((x) => D.tyres[x]);
        const seen = new Set(); const lead = pool.filter((x) => { const b = D.tyres[x].b; if (seen.has(b)) return false; seen.add(b); return true; });
        const all = [...lead, ...pool.filter((x) => !lead.includes(x))];
        return `<div class="fk-tygrid">${all.slice(0, 6).map((x, i) => tyChip(x).replace('class="fd-ty"', `class="fd-ty" style="--i:${i}"`)).join('')}</div>${all.length > 6 ? `<details class="fd-more-ty"><summary>${esc(t.moreTyres.replace('{n}', all.length - 6))}</summary><div class="fk-tygrid">${all.slice(6).map(tyChip).join('')}</div></details>` : ''}`;
      };
      const ty = sizes.length ? `${sizes.length > 1 ? `<div class="fk-sizes" role="group" aria-label="${esc(t.sizeLabel)}">${sizes.map((z, i) => `<button type="button" class="mono" data-fk-size="${esc(z)}" aria-pressed="${i === 0}">${esc(z)}</button>`).join('')}</div>` : `<p class="fk-size1 mono">${esc(sizes[0])}</p>`}<div data-fk-ty>${tyFor(sizes[0])}</div>` : `<p class="fd-none">${esc(t.noTyre)}</p>`;
      const gear = ['mt', 'at', 'cvt'].map((k) => { const o = D.oils[D.gear[k]]; return `<a href="${o.h}"><small>${esc(t.tx[k])}</small>${esc(o.n)}</a>`; }).join('');
      const bat1 = (() => { const r = (c.bt || []).map((i) => X.bats[i])[0]; return r && r[3] && r[3][0] ? r[3][0][1] : ''; })();
      const nParts = (c.p || []).length;
      const tiles = [
        ['oil', c.a ? D.oils[c.a[0]].v : t.none2],
        ['tyre', sizes[0] ? sizes[0] + (sizes.length > 1 ? ` <small>+${sizes.length - 1}</small>` : '') : t.none2],
        ['bat', bat1 || t.none2],
        ...(nParts ? [['parts', esc(t.partsShort.replace('{n}', nParts))]] : []),
      ];
      const panels = {
        oil: `${oil}<div class="fd-gear"><h4>${esc(t.gear)}</h4><div>${gear}</div></div>`,
        tyre: ty,
        bat: batHtml(c),
        parts: nParts ? partsHtml(c).replace('<details class="fd-parts">', '<details class="fd-parts" open>') : '',
      };
      out.innerHTML = `<article class="fd-res fk">
        <header class="fd-res-head"><p>${esc(c.k)}</p><h3>${esc(c.m)}</h3><p class="fd-tags">${c.a ? `<span>${esc(t.cls[c.c])}</span><span>${esc(t.fuel[c.u])}</span>` : ''}${c.y ? `<span>${esc(c.y)}</span>` : ''}</p></header>
        <div class="fk-tabs" role="tablist" aria-label="${esc(t.kitLabel)}" style="--n:${tiles.length}">${tiles.map(([k, v], i) => `<button type="button" role="tab" id="fk-t-${k}" aria-controls="fk-p-${k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-fk="${k}" style="--i:${i}"><span class="fk-ic">${t.ic[k]}</span><span class="fk-l">${esc(t.kit[k])}</span><b class="fk-v">${k === 'tyre' || k === 'parts' ? v : esc(v)}</b></button>`).join('')}<i class="fk-bar" aria-hidden="true"></i></div>
        <div class="fk-stage">${tiles.map(([k], i) => `<section class="fk-p" role="tabpanel" id="fk-p-${k}" aria-labelledby="fk-t-${k}" data-fk-p="${k}"${i ? ' hidden' : ''}>${panels[k]}</section>`).join('')}</div>
        <footer class="fd-res-foot"><p>${esc(t.manual)}</p><a class="btn btn-wa" href="${waLink(c)}" target="_blank" rel="noopener" data-wa><span>${esc(t.ask)}</span></a></footer>
      </article>`;
      const tabsEl = out.querySelector('.fk-tabs'); const stage = out.querySelector('.fk-stage');
      const btns = [...tabsEl.querySelectorAll('[data-fk]')]; const ps = [...stage.querySelectorAll('[data-fk-p]')];
      let cur = 0;
      const bar = () => { const b = btns[cur]; tabsEl.style.setProperty('--bx', `${b.offsetLeft}px`); tabsEl.style.setProperty('--bw', `${b.offsetWidth}px`); tabsEl.style.setProperty('--by', `${b.offsetTop + b.offsetHeight}px`); };
      // Switch panel: the stage eases from the old height to the new one, the new panel slides in from the side it comes from.
      const go = (i, focus) => {
        if (i === cur) return;
        const dir = i > cur ? 1 : -1; const from = stage.offsetHeight;
        btns.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
        ps[cur].hidden = true; ps[i].hidden = false; cur = i; bar();
        if (!reduce) {
          const to = stage.offsetHeight;
          stage.style.height = `${from}px`; void stage.offsetHeight; stage.classList.add('fk-anim'); stage.style.height = `${to}px`;
          const done = () => { stage.style.height = ''; stage.classList.remove('fk-anim'); stage.removeEventListener('transitionend', done); };
          stage.addEventListener('transitionend', done); setTimeout(done, 450);
          ps[i].style.setProperty('--dx', `${dir * 28}px`); ps[i].classList.remove('fk-in'); void ps[i].offsetWidth; ps[i].classList.add('fk-in');
        }
        if (focus) btns[i].focus();
      };
      btns.forEach((b, i) => b.addEventListener('click', () => go(i)));
      tabsEl.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go((cur + d + btns.length) % btns.length, true); } });
      requestAnimationFrame(bar); window.addEventListener('resize', bar, { passive: true });
      // Size pills swap the tyre list in place.
      out.querySelectorAll('[data-fk-size]').forEach((b) => b.addEventListener('click', () => {
        out.querySelectorAll('[data-fk-size]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        const box = out.querySelector('[data-fk-ty]'); const from = stage.offsetHeight;
        box.innerHTML = tyFor(b.dataset.fkSize);
        if (!reduce) { const to = stage.offsetHeight; stage.style.height = `${from}px`; void stage.offsetHeight; stage.classList.add('fk-anim'); stage.style.height = `${to}px`; setTimeout(() => { stage.style.height = ''; stage.classList.remove('fk-anim'); }, 400); box.classList.remove('fk-in'); void box.offsetWidth; box.classList.add('fk-in'); }
      }));
      out.classList.remove('fd-in'); void out.offsetWidth; out.classList.add('fd-in');
      const u = new URL(location.href); u.searchParams.set('car', key(c)); history.replaceState(null, '', u);
      if (scroll) out.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    };
    const pick = (k, scroll) => { const c = D.cars.find((x) => key(x) === k); if (!c) return; list.hidden = true; q.value = `${c.k} ${c.m}`; clear.hidden = false; mk.value = c.k; fillModels(c.k, k); render(c, scroll); };
    q.addEventListener('input', () => {
      const terms = norm(q.value).split(' ').filter(Boolean);
      clear.hidden = !q.value;
      if (!terms.length) { list.hidden = true; return; }
      const found = D.cars.filter((c) => terms.every((x) => c.s.includes(x)));
      found.sort((a, b) => (!!b.a - !!a.a) || (!!b.t - !!a.t) || a.s.indexOf(terms[0]) - b.s.indexOf(terms[0]));
      showList(found);
    });
    q.addEventListener('keydown', (e) => {
      if (list.hidden || !hits.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length; mark(); }
      else if (e.key === 'Enter') { e.preventDefault(); pick(key(hits[Math.max(0, at)]), true); }
      else if (e.key === 'Escape') list.hidden = true;
    });
    document.addEventListener('click', (e) => { if (!root.querySelector('.fd-search').contains(e.target) && !list.contains(e.target)) list.hidden = true; });
    clear.addEventListener('click', () => { q.value = ''; clear.hidden = true; list.hidden = true; out.innerHTML = ''; mk.value = ''; fillModels(''); q.focus(); const u = new URL(location.href); u.searchParams.delete('car'); u.searchParams.delete('q'); history.replaceState(null, '', u); });
    mk.addEventListener('change', () => { fillModels(mk.value); if (mk.value) md.focus(); });
    md.addEventListener('change', () => { if (md.value) pick(md.value, true); });
    list.addEventListener('click', (e) => { const b = e.target.closest('[data-car]'); if (b) pick(b.dataset.car, true); });
    const p = new URLSearchParams(location.search);
    // An unknown ?car= (old link, renamed model) falls back to a search for its text, so the visitor sees suggestions.
    const want = p.get('car') && !D.cars.some((x) => key(x) === p.get('car')) ? p.get('car').replace('|', ' ') : null;
    if (p.get('car') && !want) pick(p.get('car'), false);
    else if (want || p.get('q')) {
      q.value = want || p.get('q'); q.dispatchEvent(new Event('input'));
      if (hits.length === 1) pick(key(hits[0]), false); else q.focus();
    }
  });

  // Range filter: fuel and type chips.
  const lf = document.querySelector('[data-lb-filter]');
  if (lf) {
    const items = [...lf.querySelectorAll('[data-lb-cards] > li')];
    const st = { fuel: '', base: '' };
    const count = lf.querySelector('[data-lb-count]');
    const empty = lf.querySelector('[data-lb-empty]');
    items.forEach((li, i) => { li.style.viewTransitionName = `lb${i}`; });
    const run = () => swap(() => {
      let n = 0;
      items.forEach((li) => { const ok = (!st.fuel || li.dataset.fuel.split(' ').includes(st.fuel)) && (!st.base || li.dataset.base === st.base); li.hidden = !ok; n += ok; });
      count.textContent = fill(lf.dataset.countT, { n });
      empty.hidden = n > 0;
    });
    ['fuel', 'base'].forEach((g) => {
      const bs = [...lf.querySelectorAll(`[data-lb-${g}]`)];
      bs.forEach((b) => b.addEventListener('click', () => { st[g] = b.getAttribute(`data-lb-${g}`); bs.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); run(); }));
    });
  }

  // Before/after slider. A one-time sweep shows that the line moves.
  document.querySelectorAll('[data-cmp]').forEach((fig) => {
    const r = fig.querySelector('input');
    const set = (v) => fig.style.setProperty('--p', `${v}%`);
    r.addEventListener('input', () => { fig.dataset.touched = '1'; set(r.value); });
    if (reduce || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const step = (now) => { if (fig.dataset.touched) return; const k = Math.min(1, (now - t0) / 1800); const v = 50 + Math.sin(k * Math.PI * 2) * 22 * (1 - k); set(v); r.value = v; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(fig);
  });

  // Gearbox tabs.
  const tx = document.querySelector('[data-lb-tx]');
  if (tx) {
    const tb = [...tx.querySelectorAll('[data-tx]')];
    const ps = [...tx.querySelectorAll('[data-tx-panel]')];
    const show = (k) => swap(() => { tb.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tx === k))); ps.forEach((p) => { p.hidden = p.dataset.txPanel !== k; }); });
    tb.forEach((b, i) => {
      b.addEventListener('click', () => show(b.dataset.tx));
      b.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = tb[(i + d + tb.length) % tb.length]; n.focus(); show(n.dataset.tx); } });
    });
    ps.forEach((p) => p.removeAttribute('data-off'));
    show(tb[0].dataset.tx);
  }

  // Viscosity decoder.
  const dec = document.querySelector('[data-lb-dec]');
  if (dec) {
    const bs = [...dec.querySelectorAll('[data-grade]')];
    const cold = dec.querySelector('[data-dec-cold]'); const hot = dec.querySelector('[data-dec-hot]');
    bs.forEach((b) => b.addEventListener('click', () => {
      const [c, hh] = b.dataset.grade.split('-');
      bs.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      cold.textContent = c; hot.textContent = hh;
      dec.classList.remove('pop'); void dec.offsetWidth; dec.classList.add('pop');
    }));
  }

  // Catalogue page viewer: full page in a dialog; tap the picture to zoom to full size.
  const links = [...document.querySelectorAll('a[data-zoom]')];
  if (links.length && window.HTMLDialogElement) {
    const dlg = document.createElement('dialog');
    dlg.className = 'sv';
    dlg.innerHTML = '<button type="button" class="sv-x" aria-label="Close">×</button><div class="sv-scroll"><img alt=""></div>';
    document.body.appendChild(dlg);
    const img = dlg.querySelector('img'); const sc = dlg.querySelector('.sv-scroll');
    dlg.querySelector('.sv-x').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    img.addEventListener('click', (e) => {
      const z = !dlg.classList.contains('zoom');
      const fx = e.offsetX / img.clientWidth; const fy = e.offsetY / img.clientHeight;
      dlg.classList.toggle('zoom', z);
      if (z) requestAnimationFrame(() => { sc.scrollLeft = fx * img.clientWidth - sc.clientWidth / 2; sc.scrollTop = fy * img.clientHeight - sc.clientHeight / 2; });
    });
    links.forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      dlg.classList.remove('zoom');
      img.src = a.href; img.alt = a.getAttribute('aria-label') || '';
      dlg.showModal();
    }));
  }
  // Battery by vehicle: segment buttons (car / commercial / motorcycle), make chips, search, cards shown a
  // page at a time. Newly shown cards rise in, staggered. State lives in the URL (?g=&m=&q=).
  document.querySelectorAll('[data-bv]').forEach((root) => {
    const cards = [...root.querySelectorAll('.bv-card')];
    const segs = [...root.querySelectorAll('[data-bv-g]')];
    const chips = [...root.querySelectorAll('[data-bv-m]')];
    const q = root.querySelector('[data-bv-q]'); const count = root.querySelector('[data-bv-count]');
    const empty = root.querySelector('[data-bv-empty]'); const more = root.querySelector('[data-bv-more]');
    const step = matchMedia('(max-width: 699px)').matches ? 8 : Number(root.dataset.page) || 24;
    const ms = root.querySelector('[data-bv-ms]'); // phones: a list instead of the row of makes
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const st = { g: '', m: '', q: '', n: step };
    const norm = (x) => x.toLowerCase().replace(/\s+/g, ' ').trim();
    const run = (grow) => {
      const terms = norm(st.q).split(' ').filter(Boolean);
      // Make chips follow the segment; a chosen make that is not in it is dropped.
      chips.forEach((c) => { const ok = !c.dataset.bvM || !st.g || c.dataset.gs.split(' ').includes(st.g); c.hidden = !ok; if (!ok && st.m === c.dataset.bvM) st.m = ''; });
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.bvM === st.m)));
      segs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.bvG === st.g)));
      if (ms) { ms.value = st.m; [...ms.options].forEach((o) => { const c = chips.find((x) => x.dataset.bvM === o.value); o.hidden = !!c && c.hidden; }); }
      const hits = cards.filter((c) => (!st.g || c.dataset.g === st.g) && (!st.m || c.dataset.make === st.m) && terms.every((x) => c.dataset.text.includes(x)));
      const before = new Set(cards.filter((c) => !c.hidden));
      cards.forEach((c) => { c.hidden = true; c.classList.remove('bv-in'); });
      let k = 0;
      hits.slice(0, st.n).forEach((c) => {
        c.hidden = false;
        if (!reduce && (!grow || !before.has(c))) { c.style.setProperty('--i', String(Math.min(k++, 16))); void c.offsetWidth; c.classList.add('bv-in'); }
      });
      const shown = Math.min(st.n, hits.length);
      count.textContent = hits.length > shown ? fill(root.dataset.shownT, { a: shown, n: hits.length }) : fill(root.dataset.countT, { n: hits.length });
      empty.hidden = hits.length > 0;
      const left = hits.length - shown;
      more.hidden = left <= 0;
      if (left > 0) more.querySelector('span').textContent = fill(root.dataset.moreT, { n: Math.min(step, left) });
      const u = new URL(location.href);
      [['g', st.g], ['m', st.m], ['q', st.q.trim()]].forEach(([k2, v]) => (v ? u.searchParams.set(k2, v) : u.searchParams.delete(k2)));
      history.replaceState(null, '', u);
    };
    segs.forEach((b) => b.addEventListener('click', () => { st.g = b.dataset.bvG; st.n = step; run(); }));
    chips.forEach((c) => c.addEventListener('click', () => { st.m = st.m === c.dataset.bvM ? '' : c.dataset.bvM; st.n = step; run(); }));
    if (ms) ms.addEventListener('change', () => { st.m = ms.value; st.n = step; run(); });
    let tm; q.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { st.q = q.value; st.n = step; run(); }, 120); });
    more.addEventListener('click', () => { st.n += step; run(true); });
    const p = new URLSearchParams(location.search);
    st.g = segs.some((b) => b.dataset.bvG === p.get('g')) ? p.get('g') : '';
    st.m = p.get('m') || ''; st.q = p.get('q') || ''; q.value = st.q;
    run();
  });

  // Table filter: a search box (and a make list) over one or more tables on the page. Rows carry
  // data-text and data-make ("Isuzu|Nissan"); a group with no visible row hides itself.
  document.querySelectorAll('[data-tf]').forEach((ctl) => {
    const scope = ctl.closest('.wrap') || document;
    const q = ctl.querySelector('[data-tf-q]'); const mk = ctl.querySelector('[data-tf-make]');
    const rows = [...scope.querySelectorAll('[data-tf-list] tbody tr')];
    const groups = [...scope.querySelectorAll('[data-tf-group]')];
    const count = ctl.querySelector('[data-tf-count]'); const empty = scope.querySelector('[data-tf-empty]');
    const cats = [...scope.querySelectorAll('[data-tf-cat]')]; let cat = cats.length ? cats[0].dataset.tfCat : ''; const open = new Set();
    const norm = (x) => x.toLowerCase().replace(/\s+/g, ' ').trim();
    const run = () => {
      const terms = norm(q.value).split(' ').filter(Boolean); const m = mk ? mk.value : '';
      let n = 0;
      rows.forEach((r) => { const ok = (!m || r.dataset.make.split('|').includes(m)) && terms.every((x) => r.dataset.text.includes(x)); r.hidden = !ok; n += ok; });
      // No search: one group at a time (its button), first rows only. A search or a make looks through every group.
      const free = !terms.length && !m;
      cats.forEach((b) => b.setAttribute('aria-pressed', String(free && b.dataset.tfCat === cat)));
      groups.forEach((g) => {
        const vis = [...g.querySelectorAll('tbody tr:not([hidden])')];
        g.hidden = !vis.length || (free && cats.length > 1 && g.id !== cat);
        const btn = g.querySelector('[data-tf-all]'); const cutIt = !!btn && !open.has(g) && vis.length > 12;
        if (btn) { vis.forEach((r, i) => r.classList.toggle('late', cutIt && i >= 12)); btn.hidden = !cutIt; btn.textContent = fill(btn.dataset.tfAll, { n: vis.length }); }
      });
      count.textContent = fill(ctl.dataset.countT, { n });
      if (empty) empty.hidden = n > 0;
    };
    q.addEventListener('input', run); if (mk) mk.addEventListener('change', run);
    const pick = (id) => { cat = id; q.value = ''; if (mk) mk.value = ''; run(); };
    cats.forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); pick(b.dataset.tfCat); }));
    groups.forEach((g) => { const b = g.querySelector('[data-tf-all]'); if (b) b.addEventListener('click', () => { open.add(g); run(); }); });
    const at = location.hash.slice(1); if (cats.some((b) => b.dataset.tfCat === at)) cat = at;
    run();
    const p = new URLSearchParams(location.search).get('q');
    if (p) { q.value = p; run(); }
  });

  // Battery type explorer: the drawing takes the type's proportions and post side; one panel shows.
  document.querySelectorAll('[data-bx]').forEach((root) => {
    const ks = [...root.querySelectorAll('[data-bx-k]')]; const ps = [...root.querySelectorAll('[data-bx-p]')];
    const box = root.querySelector('.bx-box');
    root.classList.add('bx-on');
    const show = (i, focus, user) => {
      const b = ks[i];
      ks.forEach((x, k) => { x.setAttribute('aria-selected', String(k === i)); x.tabIndex = k === i ? 0 : -1; });
      ps.forEach((p, k) => { p.hidden = k !== i; p.classList.remove('xp-in'); }); void ps[i].offsetWidth; ps[i].classList.add('xp-in');
      box.style.setProperty('--l', b.dataset.l); box.style.setProperty('--h', b.dataset.h);
      box.dataset.side = b.dataset.side; box.dataset.big = b.dataset.big;
      if (focus) b.focus();
      if (user) history.replaceState(null, '', `#${b.id}`);
    };
    ks.forEach((b, i) => {
      b.addEventListener('click', () => show(i, false, true));
      b.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (d) { e.preventDefault(); show((i + d + ks.length) % ks.length, true, true); } });
    });
    const h0 = location.hash && ks.findIndex((b) => `#${b.id}` === location.hash);
    show(h0 > 0 ? h0 : 0);
    if (h0 > 0) root.scrollIntoView({ block: 'start' });
  });

  // JIS code decoder (battery guide): 46B24L(S) = rank, case group, length, side, large terminal.
  document.querySelectorAll('[data-jis]').forEach((root) => {
    const D = JSON.parse(root.parentNode.querySelector('[data-jis-data]').textContent); const t = D.t;
    const q = root.querySelector('[data-jis-q]'); const out = root.querySelector('[data-jis-out]');
    const clean = (x) => x.toUpperCase().replace(/\s+/g, '').replace(/^MFOEM|^ISS|^MF(?=[A-Z0-9])/, '').replace(/MF$/, '').replace(/^(.*[LR])S$/, '$1(S)');
    const run = () => {
      const raw = clean(q.value); if (!raw) { out.innerHTML = ''; return; }
      const code = D.O[raw] || raw;
      const m = /^(\d{2,3})([A-H])(\d{2})([LR])?(\(S\))?$/.exec(code);
      root.querySelectorAll('[data-jis-s]').forEach((b) => b.setAttribute('aria-pressed', String(clean(b.dataset.jisS) === raw)));
      if (!m) { out.innerHTML = `<p class="jis-not">${esc(t.notJis)}</p>`; return; }
      const g = D.G[m[2]]; const side = m[4] || 'R';
      const seg = [[m[1], t.rank, t.rankT], [m[2], t.group, g ? fill(t.groupT, { g: m[2], w: g.W, h: g.H }) : ''], [m[3], t.len, fill(t.lenT, { n: +m[3] })], [side, t.side, t[side]], [m[5] || '', t.big, m[5] ? t.bigT : t.noBig]];
      const key = `${m[1]}${m[2]}${m[3]}${side}${m[5] || ''}`;
      const where = D.W[key] || [];
      out.innerHTML = `${code !== raw ? `<p class="jis-old">${esc(fill(t.oldNew, { o: q.value.toUpperCase().trim(), n: code }))}</p>` : ''}
        <p class="jis-code mono">${seg.map((s, i) => `<span class="jis-s${i + 1}${s[0] ? '' : ' jis-off'}" style="--i:${i}">${esc(s[0] || '(S)')}</span>`).join('')}</p>
        <dl class="rt-defs jis-defs">${seg.map((s, i) => `<div style="--i:${i}"><dt>${s[0] ? `${esc(s[0])} · ` : ''}${esc(s[1])}</dt><dd>${esc(s[2])}</dd></div>`).join('')}</dl>
        ${where.length ? `<p class="jis-where"><span>${esc(t.where)}</span>${where.map(([n, u]) => `<a href="${u}#t-${key.replace(/[()]/g, '')}">${esc(n)}</a>`).join('')}</p>` : ''}`;
    };
    q.addEventListener('input', run);
    root.querySelectorAll('[data-jis-s]').forEach((b) => b.addEventListener('click', () => { q.value = b.dataset.jisS; run(); }));
    run();
  });

  // Fitting steps (battery guide): the matching clamp lifts off or goes on, step by step, once seen.
  document.querySelectorAll('[data-fit]').forEach((root) => {
    const items = [...root.querySelectorAll('[data-steps] li')];
    const set = (li) => { items.forEach((x) => x.classList.toggle('on', x === li)); root.dataset.post = li ? li.dataset.post : ''; root.dataset.mode = li ? li.parentNode.dataset.steps : ''; };
    items.forEach((li) => { li.tabIndex = 0; li.addEventListener('mouseenter', () => set(li)); li.addEventListener('focus', () => set(li)); li.addEventListener('click', () => set(li)); });
    if (reduce) return;
    onView(root, () => { let i = 0; const tick = () => { if (root.dataset.touched) return; set(items[i]); i += 1; if (i < items.length) setTimeout(tick, 1400); else setTimeout(() => { if (!root.dataset.touched) set(null); }, 1600); }; tick(); }, 0.4);
    root.addEventListener('pointerdown', () => { root.dataset.touched = '1'; });
  });
  // Tyre line filter (Hankook & Laufenn): size search plus use and brand chips over the pattern cards.
  // Sizes compare as digits only, so 185/65R15, 185/65 R15 and 1856515 all match; a partial size filters as you type.
  document.querySelectorAll('[data-pf]').forEach((tools) => {
    const sec = tools.closest('section'); const items = [...sec.querySelectorAll('[data-pf-item]')];
    const none = sec.querySelector('[data-pf-none]'); const q = tools.querySelector('[data-pf-q]');
    const norm = (x) => String(x).toUpperCase().replace(/[^0-9X.]/g, '');
    const sizes = items.map((li) => li.dataset.sizes.split(' ').map((z) => [z, norm(z)]));
    const st = { use: '', brand: '' };
    const run = () => {
      const want = norm(q.value); let n = 0;
      items.forEach((li, i) => {
        const hits = want ? sizes[i].filter(([, d]) => d.startsWith(want)).map(([z]) => z.replace(/^(\d{3})(\d{2})R/, '$1/$2R')) : [];
        const ok = (!st.use || li.dataset.use === st.use) && (!st.brand || li.dataset.brand === st.brand) && (!want || hits.length);
        li.hidden = !ok; if (ok) n += 1;
        li.querySelector('[data-pf-hit]').textContent = want && hits.length ? hits.slice(0, 3).join(' · ') + (hits.length > 3 ? ' …' : '') : '';
      });
      none.hidden = n > 0;
    };
    ['use', 'brand'].forEach((k) => {
      const btns = [...tools.querySelectorAll(`[data-pf-${k}]`)];
      btns.forEach((b) => b.addEventListener('click', () => { st[k] = b.getAttribute(`data-pf-${k}`); btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); swap(run); }));
    });
    q.addEventListener('input', run);
    const u = new URLSearchParams(location.search).get('size'); if (u) { q.value = u; run(); }
  });
})();

/* Search tabs on the finder page: by car, tyre size (width → ratio → rim), oil by grade, battery by code. */
(function () {
  var box = document.querySelector('[data-ft]');
  if (!box) return;
  var D = JSON.parse(box.querySelector('[data-ft-data]').textContent);
  var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fmt = function (s, v) { return s.replace(/\{(\w+)\}/g, function (m, k) { return v[k] !== undefined ? v[k] : m; }); };
  var params = new URLSearchParams(location.search);
  // tabs
  var tabs = [].slice.call(box.querySelectorAll('[data-ft-tab]'));
  var show = function (k, focus) {
    tabs.forEach(function (t) { var on = t.getAttribute('data-ft-tab') === k; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
    box.querySelectorAll('[data-ft-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-ft-panel') !== k; });
    var u = new URL(location.href); if (k === 'car') u.searchParams.delete('tab'); else u.searchParams.set('tab', k); history.replaceState(null, '', u);
  };
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(t.getAttribute('data-ft-tab')); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!n) return;
      e.preventDefault(); show(tabs[(i + n + tabs.length) % tabs.length].getAttribute('data-ft-tab'), true);
    });
  });
  var want = params.get('tab'); if (want && box.querySelector('[data-ft-panel="' + want + '"]')) show(want);
  var card = function (href, img, small, name, meta) {
    return '<li><a class="ft-card" href="' + href + '"><span class="ft-card-img">' + (img ? '<img src="' + img + '" alt="" loading="lazy">' : '') + '</span><span><small>' + esc(small) + '</small><strong>' + esc(name) + '</strong>' + (meta ? '<em>' + esc(meta) + '</em>' : '') + '</span></a></li>';
  };
  // tyre size
  var W = box.querySelector('[data-ft-w]'), A = box.querySelector('[data-ft-a]'), R = box.querySelector('[data-ft-r]'), outS = box.querySelector('[data-ft-out="size"]');
  var fill = function (sel, vals, label) {
    sel.innerHTML = '<option value="">' + esc(D.t.pick) + '</option>' + vals.map(function (v) { return '<option value="' + esc(v) + '">' + esc(label ? label(v) : v) + '</option>'; }).join('');
    sel.disabled = !vals.length;
  };
  var uniq = function (a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); };
  var num = function (a, b) { return parseFloat(String(a).replace('x', '')) - parseFloat(String(b).replace('x', '')) || String(a).localeCompare(String(b)); };
  var ratioLabel = function (v) { return v === '' ? D.t.noRatio : v.charAt(0) === 'x' ? 'x ' + v.slice(1) : v; };
  fill(W, uniq(D.sizes.map(function (z) { return z[0]; })).sort(num));
  var sizeOut = function () {
    var hit = D.sizes.filter(function (z) { return z[0] === W.value && z[1] === A.value && z[2] === R.value; })[0];
    if (!hit) { outS.innerHTML = ''; return; }
    var list = (D.ts[hit[3]] || []).map(function (s) { return D.tyres[s]; }).filter(Boolean);
    outS.innerHTML = '<p class="ft-n">' + esc(fmt(D.t.sizeN, { n: list.length, z: hit[3] })) + '</p><ul class="ft-cards">' + list.map(function (p) { return card(p.h, p.i, p.b, p.n.replace(p.b + ' ', '').replace(/^Dunlop /, ''), ''); }).join('') + '</ul>';
  };
  W.addEventListener('change', function () { fill(A, uniq(D.sizes.filter(function (z) { return z[0] === W.value; }).map(function (z) { return z[1]; })).sort(num), ratioLabel); fill(R, []); outS.innerHTML = ''; if (A.options.length === 2) { A.selectedIndex = 1; A.dispatchEvent(new Event('change')); } });
  A.addEventListener('change', function () { fill(R, uniq(D.sizes.filter(function (z) { return z[0] === W.value && z[1] === A.value; }).map(function (z) { return z[2]; })).sort(num)); outS.innerHTML = ''; if (R.options.length === 2) { R.selectedIndex = 1; sizeOut(); } });
  R.addEventListener('change', sizeOut);
  // oil
  var fuel = '', V = box.querySelector('[data-ft-v]'), outO = box.querySelector('[data-ft-out="oil"]');
  var oilOut = function () {
    var list = Object.keys(D.oils).map(function (k) { return D.oils[k]; }).filter(function (o) { return (!fuel || o.f.indexOf(fuel) >= 0) && (!V.value || o.v === V.value); });
    outO.innerHTML = '<p class="ft-n">' + esc(fmt(D.t.oilN, { n: list.length })) + '</p><ul class="ft-cards">' + list.map(function (o) { return card(o.h, o.i, o.v, o.n, o.f.map(function (x) { return D.t.fuel[x]; }).join(' · ')); }).join('') + '</ul>';
  };
  box.querySelectorAll('[data-ft-fuel]').forEach(function (b) {
    b.addEventListener('click', function () { fuel = b.getAttribute('data-ft-fuel'); box.querySelectorAll('[data-ft-fuel]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); oilOut(); });
  });
  V.addEventListener('change', oilOut); oilOut();
  // battery
  var B = box.querySelector('[data-ft-b]'), outB = box.querySelector('[data-ft-out="battery"]');
  B.addEventListener('change', function () {
    var b = D.bat[B.value]; if (!b) { outB.innerHTML = ''; return; }
    outB.innerHTML = '<p class="ft-n">' + esc(fmt(D.t.batN, { n: b.r.length, c: b.c })) + '</p><ul class="ft-cards ft-cards-t">' + b.r.map(function (r) { return card(r[3], '', r[0], r[1], r[2] ? r[2] + ' Ah' : ''); }).join('') + '</ul>';
  });
})();
