// Last pass over the finished HTML: small leftovers from source data that are the same on every page.
// en: "1 sizes" -> "1 size"; Indonesian words inside vehicle names. id: month names and document notes.
// zh: full-width punctuation, no space between Chinese characters, city names.
const EN_MONTH = 'January|February|March|April|May|June|July|August|September|October|November|December';
const M = EN_MONTH.split('|');
const M_ID = 'Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember'.split(' ');
const DATE = new RegExp(`(Printed )?\\b(${EN_MONTH}) (\\d{4})\\b`, 'g');
const CITY = { Makassar: '望加锡', Kendari: '肯达里', Palu: '帕卢', Morowali: '莫罗瓦利', Jakarta: '雅加达' };
const HAN = '\\u4e00-\\u9fff';
const re = (s, f = 'g') => new RegExp(s, f);
const fuel = (s, petrol, taxi, now) => s.replace(/\bBensin\b/g, petrol)
  .replace(/\(\s*Taksi\s*\)/g, `(${taxi})`).replace(/(\d{4})-sekarang/g, now);

// Indonesian words in the Aspira price list's vehicle column.
const PARTS = [['Semua Mobil', 'All cars', '所有车型'], ['Lampu Sein / Mundur', 'Indicator / reversing light', '转向灯 / 倒车灯'], ['Lampu Senja / Plat Nomor', 'Position / number plate light', '示宽灯 / 牌照灯'],
  ['Lampu Sein Warna Kuning', 'Indicator, amber', '转向灯，黄色'], ['Lampu Depan', 'Headlight', '前大灯'], ['Lampu Rem', 'Brake light', '刹车灯'], ['Lampu Aksesoris', 'Accessory light', '附件灯'],
  ['Snail / Keong', 'Snail', '蜗牛式'], ['Merah', 'red', '红色'], ['Bening', 'clear', '透明'], ['\\(Lama\\)', '(old model)', '(旧款)'], ['\\(Baru\\)', '(new model)', '(新款)'],
  ['Kanan', 'right', '右'], ['Kiri', 'left', '左'], ['Atas', 'upper', '上'], ['Bawah', 'lower', '下'], ['O-ring Kotak', 'square O-ring', '方形 O 型圈']]
  .map(([a, e, z]) => [new RegExp(/^\\/.test(a) ? a : `\\b${a}\\b`, 'g'), e, z]);
const parts = (s, k) => PARTS.reduce((t, r) => t.replace(r[0], r[k]), s);

const en = (s) => fuel(parts(s, 1), 'Petrol', 'Taxi', '$1+').replace(/(^|[^\d.,/-])1 (size|pattern)s\b/g, (m, a, w) => `${a}1 ${w}`)
  .replace(/\b(catalog)(s?)\b/gi, (m, a, p) => `${a}${m === m.toUpperCase() ? 'UE' : 'ue'}${p}`).replace(/\bpage (\d+(?:, \d+)+|\d+–\d+)/g, (m, p) => `pages ${p.replace(/, (?=\d+$)/, ' and ')}`);
const id = (s) => fuel(s, 'Bensin', 'Taksi', '$1-sekarang')
  .replace(DATE, (m, pr, mo, y) => `${pr ? 'Dicetak ' : ''}${M_ID[M.indexOf(mo)]} ${y}`)
  .replace(/\(background removed\)/g, '(latar belakang dihapus)').replace(/\((covers) /g, '(mencakup ').replace(/, product data sheet/g, ', lembar data produk').replace(/, product page and data/g, ', halaman dan data produk')
  .replace(/^(.*\S) leaflet, (?=\p{Lu}\p{Ll}+ \d{4})/u, 'Leaflet $1, ').replace(/(\d) %/g, '$1%');
const LATIN_ONLY = /^[^\u4e00-\u9fff]*$/;
function zh(s0, prev) {
  let s = fuel(parts(s0, 2), '汽油', '出租车', '$1 年至今');
  s = s.replace(DATE, (m, pr, mo, y) => `${y} 年 ${M.indexOf(mo) + 1} 月${pr ? '印制' : ''}`)
    .replace(/ ?\(background removed\)/g, '（已去除背景）').replace(/ leaflet, (?=\d{4} 年)/g, ' 宣传页，').replace(/\(covers ([^)]*)\)/g, '（涵盖 $1）').replace(/, product data sheet/g, '，产品数据表').replace(/, product page and data/g, '，产品页面与数据');
  // Label and value split over two tags: "<b>包装</b>: 20 L".
  if (prev) s = s.replace(/^\s+(?=\S)/, (m) => (/[：，。；、]$/.test(prev) ? '' : m)).replace(/^: ?/, '：').replace(/^\. ?$/, '。').replace(/^, /, '、');
  s = s.replace(/^\. ?$/, '。').replace(/^\. ?(?=[\u4e00-\u9fff])/, '。');
  if (LATIN_ONLY.test(s)) {
    // A list of cities on its own.
    const parts = s.trim().split(/( · |, )/);
    if (parts.length && parts.every((p, k) => (k % 2 ? true : CITY[p]))) return s.replace(/\b(Makassar|Kendari|Palu|Morowali|Jakarta)\b/g, (c) => CITY[c]).replace(/, /g, '、');
    return s;
  }
  if (!/Jl\.|Kota |Sulawesi|Bengkel|PT /.test(s)) s = s.replace(/\b(Makassar|Kendari|Palu|Morowali|Jakarta)\b(?! Rally)/g, (c) => CITY[c]);
  return s
    .replace(re(`([${HAN}）”》])\\s*, (?=第)`), '$1，').replace(re(`(?<=\\S), (?=第)`), '，')
    .replace(re(`([${HAN}）”》]) ?, ?`), '$1、').replace(re(`, ?(?=[${HAN}（“《])`), '，')
    .replace(re(`([${HAN}）”》]) ?: ?(?!/)`), '$1：').replace(re(`: (?=[${HAN}（“《])`), '：')
    .replace(re(`([${HAN}）”》])\\.(?=\\s|$)`), '$1。').replace(/(\S)\.(\s*)$/, (m, a, sp, k, all) => (/\b(No|etc|Ltd|Co|Tbk)$/.test(all.slice(0, k + 1)) ? m : `${a}。${sp}`))
    .replace(re(`(?<!\\bNo)(?<=[\\w)])\\. (?=[${HAN}]|PT )`), '。').replace(/([：，。；、])\s+$/, '$1')
    .replace(re(`([${HAN}])[ \\u00a0]+(?=[${HAN}])`), '$1')
    .replace(/([，。；：、！？）》]) +(?=\S)/g, '$1')
    .replace(re(` +([，。；：、！？])`), '$1')
    .replace(/。{2,}/g, '。');
}
const FN = { en, id, zh };

function waLink(url) {
  // Prepared WhatsApp messages: same rules, line by line.
  const m = url.match(/^(https:\/\/wa\.me\/\d+\?text=)(.*)$/); if (!m) return url;
  let t; try { t = decodeURIComponent(m[2]); } catch (e) { return url; }
  const out = t.split('\n').map((l) => (/https?:/.test(l) ? l.replace(re(`([${HAN}]): (?=http)`), '$1：') : zh(l, false).replace(/^([^：]*[\u4e00-\u9fff]：)$/, '$1'))).join('\n');
  return out === t ? url : m[1] + encodeURIComponent(out);
}

module.exports = (html, lang) => {
  const fn = FN[lang]; if (!fn) return html;
  let prev = '';
  return html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<[^>]+>)/).map((x) => {
    if (!x) return x;
    if (!x.startsWith('<')) {
      if (!x.trim()) return /[：，。；、]$/.test(prev) ? '' : x;
      if (/^\s%$/.test(x)) return '%';
      const out = fn(x, prev); prev = lang === 'zh' && /[\u4e00-\u9fff）：，。；、]\s*$/.test(out) ? out.trim().slice(-1) : ''; return out;
    }
    if (/^<(script|style)/.test(x)) return x;
    if (/^<\/?(p|div|li|td|th|tr|h[1-6]|section|ul|ol|header|figure|dd|dt|label|button)\b/.test(x)) prev = '';
    let y = x.replace(/\s(alt|title|placeholder|aria-label|content)="([^"]*)"/g, (m, k, v) => (/^https?:|=/.test(v) ? m : ` ${k}="${fn(v, false)}"`));
    if (lang === 'zh') y = y.replace(/ href="(https:\/\/wa\.me\/[^"]*)"/, (m, u) => ` href="${waLink(u)}"`);
    return y;
  }).join('');
};
