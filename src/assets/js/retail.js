// Dunlop & Falken pages: fitment search and size comparison. No dependencies.
(function () {
  // Fitment table filter
  const ctl = document.querySelector('[data-fit-controls]');
  if (ctl) {
    const q = ctl.querySelector('[data-q]');
    const make = ctl.querySelector('[data-make]');
    const rows = [...document.querySelectorAll('[data-list] tbody tr')];
    const count = document.querySelector('[data-count]');
    const empty = document.querySelector('[data-empty]');
    const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();
    const run = () => {
      const terms = norm(q.value).split(' ').filter(Boolean);
      const m = make.value;
      rows.forEach((r) => {
        r.hidden = !((!m || r.dataset.make === m) && terms.every((x) => r.dataset.text.includes(x)));
      });
      const n = rows.filter((r) => !r.hidden).length;
      count.textContent = `${n} model${n === 1 ? '' : 's'}`;
      empty.hidden = n > 0;
    };
    q.addEventListener('input', run);
    make.addEventListener('change', run);
    const p = new URLSearchParams(location.search).get('q');
    if (p) { q.value = p; run(); }
  }

  // Size comparison
  const calc = document.querySelector('[data-size-calc]');
  if (calc) {
    const a = calc.querySelector('[data-a]');
    const b = calc.querySelector('[data-b]');
    const out = calc.querySelector('[data-out]');
    const parse = (s) => {
      const m = s.toUpperCase().replace(/\s/g, '').match(/^(?:LT)?(\d{3})\/(\d{2})Z?R(\d{2})/);
      if (!m) return null;
      const w = +m[1]; const ar = +m[2]; const rim = +m[3];
      const side = (w * ar) / 100;
      return { w, side, dia: rim * 25.4 + 2 * side };
    };
    const run = () => {
      const x = parse(a.value); const y = parse(b.value);
      if (!x || !y) { out.textContent = 'Type sizes like 185/65R15.'; return; }
      const d = ((y.dia - x.dia) / x.dia) * 100;
      const ok = Math.abs(d) <= 3;
      out.innerHTML = '';
      const rows = [
        ['Overall diameter', `${x.dia.toFixed(0)} mm`, `${y.dia.toFixed(0)} mm`],
        ['Sidewall height', `${x.side.toFixed(0)} mm`, `${y.side.toFixed(0)} mm`],
        ['Section width', `${x.w} mm`, `${y.w} mm`],
      ];
      const t = document.createElement('table');
      t.className = 'rt-table';
      t.innerHTML = '<thead><tr><th></th><th class="num">Original</th><th class="num">New</th></tr></thead>';
      const tb = document.createElement('tbody');
      rows.forEach(([k, v1, v2]) => {
        const tr = document.createElement('tr');
        [k, v1, v2].forEach((v, i) => { const c = document.createElement(i ? 'td' : 'th'); c.textContent = v; if (i) c.className = 'num mono'; tr.appendChild(c); });
        tb.appendChild(tr);
      });
      t.appendChild(tb);
      const p = document.createElement('p');
      p.className = ok ? 'rt-calc__ok' : 'rt-calc__warn';
      p.textContent = `Difference ${d > 0 ? '+' : ''}${d.toFixed(1)}%. ${ok ? 'Within about 3%.' : 'More than 3%: speedometer and clearance change noticeably.'} At an indicated 100 km/h the car would travel ${(100 * (1 + d / 100)).toFixed(0)} km/h.`;
      out.append(t, p);
    };
    a.addEventListener('input', run);
    b.addEventListener('input', run);
    run();
  }
})();
