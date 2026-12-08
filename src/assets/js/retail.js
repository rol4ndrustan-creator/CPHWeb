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
})();
