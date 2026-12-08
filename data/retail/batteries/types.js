// Battery type codes shared by the GS Astra, INCOE and Aspira lines.
// - parseRows: turns a spec table copied from a catalogue into objects.
// - key: one spelling for a type, so "NS 40ZL", "NS40ZL" and "36B20L" meet. Old JIS names
//   (NS40ZL) are mapped to the new JIS code (36B20L) with the pairs printed in the GS Premium
//   and INCOE Premium, Gold and MF tables; registerPairs() adds them as the lines load.
// - decode: reads a new JIS code the way the INCOE catalogue explains it (page 7):
//   36 B 20 L (S) = performance rank, case size group (width x height), length in cm,
//   terminal position (L left, R right), (S) large terminal.

const NUM = new Set(['ah', 'cca', 'rc', 'L', 'W', 'H', 'TH', 'acid', 'kg', 'v', 'plates', 'ccaDin']);
const parseRows = (text, cols) => text.trim().split('\n').map((line) => {
  const parts = line.trim().split(/\s+/);
  if (parts.length !== cols.length) throw new Error(`battery table: "${line}" has ${parts.length} values, expected ${cols.length} (${cols.join(' ')})`);
  const row = {};
  cols.forEach((c, i) => {
    const v = parts[i];
    if (v === '-') return;
    row[c] = NUM.has(c) ? Number(v.replace(',', '.')) : v;
  });
  return row;
});

const OLD = new Map(); // "NS40ZL" -> "36B20L"
const clean = (x) => String(x || '').toUpperCase().replace(/\s+/g, '').replace(/^MFOEM|^ISS|^MF(?=[A-Z0-9])/, '').replace(/MF$/, '').replace(/^GTZ-/, 'GTZ');
// "(S)" and a trailing S after L/R both mean the large-terminal version.
const sTail = (x) => x.replace(/^(.*[LR])S$/, '$1(S)');
const registerPairs = (rows) => rows.forEach((r) => { if (r.o && r.n) OLD.set(sTail(clean(r.o)), sTail(clean(r.n))); });

const ALIAS = { '355LN2': 'LN2', '370LN3': 'LN3', 'S-95': 'S95', 'Q-85': 'Q85' };
const key = (x) => {
  if (!x) return '';
  let k = sTail(clean(x));
  if (ALIAS[k]) k = ALIAS[k];
  if (OLD.has(k)) k = OLD.get(k);
  // A small JIS code with no L or R is the R version (65B24 = 65B24R in the GS lists).
  if (/^\d{2,3}[A-E]\d{2}$/.test(k)) k += 'R';
  return k;
};
// Old name for a new code, if the catalogues give one.
const oldName = (k) => { for (const [o, n] of OLD) if (n === k) return o; return ''; };

const JIS = /^(\d{2,3})([A-H])(\d{2})([LR])?(\(S\))?$/;
// Width x height of each case group, from the dimension columns of the same tables.
const GROUP = {
  A: { W: 126, H: 154 }, B: { W: 129, H: 203 }, C: { W: 135, H: 207 }, D: { W: 173, H: 204 },
  E: { W: 176, H: 213 }, F: { W: 182, H: 213 }, G: { W: 222, H: 213 }, H: { W: 278, H: 220 },
};
const decode = (code) => {
  const m = JIS.exec(key(code));
  if (!m) return null;
  return { rank: Number(m[1]), group: m[2], length: Number(m[3]), side: m[4] || '', big: !!m[5], size: GROUP[m[2]] || null };
};

module.exports = { parseRows, key, registerPairs, oldName, decode, GROUP, OLD };
