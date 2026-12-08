// Toko brand guides: fitment search and size comparison. Strings come from data attributes
// written by the page in its own language. No dependencies.
(function () {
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
      const ok = Math.abs(d) <= 3;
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
      p.textContent = `${fill(T.diff, { d: (d > 0 ? '+' : '') + d.toFixed(1) })} ${ok ? T.ok : T.warn} ${fill(T.speed, { v: (100 * (1 + d / 100)).toFixed(0) })}`;
      out.append(t, p);
    };
    a.addEventListener('input', run);
    b.addEventListener('input', run);
    run();
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const swap = (fn) => (!reduce && document.startViewTransition ? document.startViewTransition(fn) : fn());

  // Car finder: Mobil's oil and the Dunlop/Falken tyres for one car. Data from the page's JSON block.
  document.querySelectorAll('[data-finder]').forEach((root) => {
    const D = JSON.parse(root.querySelector('[data-fd-data]').textContent);
    const t = D.t;
    const q = root.querySelector('[data-fd-q]');
    const clear = root.querySelector('[data-fd-clear]');
    const list = root.querySelector('[data-fd-list]');
    const out = root.querySelector('[data-fd-result]');
    const makes = [...root.querySelectorAll('[data-fd-make]')];
    const more = root.querySelector('[data-fd-more]');
    if (more) more.addEventListener('click', () => { const ul = root.querySelector('[data-fd-makes]'); ul.classList.add('open'); more.parentNode.remove(); });
    const key = (c) => `${c.k}|${c.m}`;
    const norm = (x) => x.toLowerCase().replace(/[-()]/g, '').replace(/\s+/g, ' ').trim();
    D.cars.forEach((c) => { c.s = norm(`${c.k} ${c.m}`); });
    const carBtn = (c) => `<li><button type="button" data-car="${esc(key(c))}"><span>${esc(c.m)}</span><small>${esc(c.y || (c.a ? `${t.cls[c.c]} · ${t.fuel[c.u]}` : ''))}</small>${c.a ? '<i class="fd-has-oil" aria-hidden="true"></i>' : ''}</button></li>`;
    const showList = (cars, head) => {
      list.hidden = false;
      list.innerHTML = cars.length ? `${head ? `<p class="fd-label">${esc(head)} · ${esc(t.count.replace('{n}', cars.length))}</p>` : ''}<ul class="fd-cars">${cars.slice(0, 60).map(carBtn).join('')}</ul>` : `<p class="fd-none">${esc(t.none.replace('{q}', q.value))}</p>`;
    };
    const pressMake = (m) => makes.forEach((b) => { const on = b.dataset.fdMake === m; b.setAttribute('aria-pressed', String(on)); if (on) b.closest('ul').classList.add('open'); });
    const oilCard = (slug, label, i) => { const o = D.oils[slug]; return `<a class="fd-pick lb-${o.tone}" href="${o.h}" style="--i:${i}"><span class="fd-pick-img"><img src="${o.i}" alt=""></span><span><small>${esc(label)}</small><strong>${esc(o.n.replace(` ${o.v}`, ''))}</strong><b class="mono">${esc(o.v)}</b></span></a>`; };
    const waLink = (c) => {
      const oil = c.a ? c.a.map((s) => D.oils[s].n).join(' / ') : '';
      const ty = c.t.slice(0, 1).map((x) => `${D.tyres[x.s].n} ${x.z.join(', ')}`).join('');
      const lines = [...t.wa.lines, `- ${t.wa.car}: ${c.k} ${c.m}${c.y ? ` (${c.y})` : ''}`, oil ? `- ${t.wa.oil}: ${oil}` : null, ty ? `- ${t.wa.tyre}: ${ty}` : null, ...t.wa.tail].filter((x) => x !== null);
      return t.wa.base + encodeURIComponent(lines.join('\n'));
    };
    const render = (c, scroll) => {
      const tyres = c.t.slice(0, 4);
      const oil = c.a ? `${c.a.map((s, i) => oilCard(s, c.a.length > 1 ? `${t.first} · ${t.either}` : t.first, i)).join('')}${c.b && c.b.length ? `<p class="fd-alt"><span>${esc(t.second)}</span>${c.b.map((s) => `<a href="${D.oils[s].h}">${esc(D.oils[s].n)}</a>`).join('')}</p>` : ''}` : `<p class="fd-none">${esc(t.noOil)}</p>`;
      const ty = tyres.length ? `<ul class="fd-tyres">${tyres.map((x, i) => { const p = D.tyres[x.s]; return `<li style="--i:${i}"><a href="${p.h}">${p.i ? `<img src="${p.i}" alt="">` : ''}<span><strong>${esc(p.n)}</strong><span class="fd-sizes">${x.z.map((z) => `<b class="mono">${esc(z)}</b>`).join('')}</span></span></a></li>`; }).join('')}</ul>` : `<p class="fd-none">${esc(t.noTyre)}</p>`;
      const gear = ['mt', 'at', 'cvt'].map((k) => { const o = D.oils[D.gear[k]]; return `<a href="${o.h}"><small>${esc(t.tx[k])}</small>${esc(o.n)}</a>`; }).join('');
      out.innerHTML = `<article class="fd-res">
        <header class="fd-res-head"><p>${esc(c.k)}</p><h3>${esc(c.m)}</h3><p class="fd-tags">${c.a ? `<span>${esc(t.cls[c.c])}</span><span>${esc(t.fuel[c.u])}</span>` : ''}${c.y ? `<span>${esc(c.y)}</span>` : ''}</p></header>
        <div class="fd-res-grid"><section><h4>${esc(t.oil)}</h4>${oil}</section><section><h4>${esc(t.tyres)}</h4>${ty}</section></div>
        <div class="fd-gear"><h4>${esc(t.gear)}</h4><div>${gear}</div></div>
        <footer class="fd-res-foot"><p>${esc(t.manual)}</p><a class="btn btn-wa" href="${waLink(c)}" target="_blank" rel="noopener" data-wa><span>${esc(t.ask)}</span></a></footer>
      </article>`;
      out.classList.remove('fd-in'); void out.offsetWidth; out.classList.add('fd-in');
      const u = new URL(location.href); u.searchParams.set('car', key(c)); history.replaceState(null, '', u);
      if (scroll) out.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    };
    const pick = (k, scroll) => { const c = D.cars.find((x) => key(x) === k); if (!c) return; pressMake(c.k); list.hidden = true; q.value = `${c.k} ${c.m}`; clear.hidden = false; render(c, scroll); };
    q.addEventListener('input', () => {
      const terms = norm(q.value).split(' ').filter(Boolean);
      clear.hidden = !q.value;
      if (!terms.length) { list.hidden = true; return; }
      pressMake(null);
      const hits = D.cars.filter((c) => terms.every((x) => c.s.includes(x)));
      hits.sort((a, b) => (!!b.a - !!a.a));
      showList(hits);
    });
    q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); const b = list.querySelector('[data-car]'); if (b) pick(b.dataset.car, true); } });
    clear.addEventListener('click', () => { q.value = ''; clear.hidden = true; list.hidden = true; out.innerHTML = ''; pressMake(null); q.focus(); });
    makes.forEach((b) => b.addEventListener('click', () => {
      const m = b.dataset.fdMake; const on = b.getAttribute('aria-pressed') === 'true';
      pressMake(on ? null : m);
      if (on) { list.hidden = true; return; }
      showList(D.cars.filter((c) => c.k === m).sort((x, y) => (!!y.a - !!x.a) || x.m.localeCompare(y.m)), m);
    }));
    list.addEventListener('click', (e) => { const b = e.target.closest('[data-car]'); if (b) pick(b.dataset.car, true); });
    const p = new URLSearchParams(location.search);
    if (p.get('car')) pick(p.get('car'), false);
    else if (p.get('q')) { q.value = p.get('q'); q.dispatchEvent(new Event('input')); }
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
  const links = [...document.querySelectorAll('[data-sheet]')];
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
})();
