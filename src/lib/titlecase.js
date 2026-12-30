// Title Case for headings, applied to the finished HTML so every heading follows
// one rule whatever template or data file it came from.
// Applies to <h1>-<h4> and to any element carrying the class "tc".
// Text inside <small> is left alone (sub-lines under a heading stay in sentence case).
// Chinese pages are left as written.

// Words kept lower case unless they open the heading or follow a colon.
const MINOR = {
  en: new Set('a an the and but or nor for so yet as at by in of off on per to up via vs with from into onto over'.split(' ')),
  // Kata tugas (EYD): conjunctions, prepositions and particles.
  id: new Set('dan atau di ke dari yang untuk dengan pada per oleh bagi serta tetapi namun karena dalam agar supaya sebagai akan antara hingga sampai tentang terhadap tanpa para si sang kepada daripada bahwa pun maupun atas via vs'.split(' ')),
};
// Units and symbols that must keep their case.
const KEEP = new Set('km kg g l ml h rpm kw kva mm cm m x'.split(' '));

// One part of a word (words are split at hyphens).
function part(p, lang, minorOk) {
  const bare = p.replace(/&#?\w+;/g, "'");
  if (!/\p{L}/u.test(bare)) return p;
  if (/\p{Script=Greek}/u.test(bare)) return p; // "α-13" is a product name
  if (/\p{Lu}|\d/u.test(bare)) return p; // already capitalised, acronyms, model codes
  const core = bare.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '').toLowerCase();
  if (KEEP.has(core)) return p;
  if (minorOk && MINOR[lang].has(core)) return p;
  return p.replace(/^([^\p{L}&]*)(\p{Ll})/u, (m, pre, c) => pre + c.toUpperCase());
}

function word(w, lang, first) {
  if (lang === 'en' && /^on\/off$/.test(w)) return 'On/Off';
  if (lang === 'en' && /^off-\p{L}/u.test(w)) return w.split('-').map((p) => part(p, lang, false)).join('-'); // Off-Road
  if (/^&|[@/\\]|\.\p{L}/u.test(w)) return w; // entities, emails, paths, domains
  // Indonesian prefix on a loan word (di-grease): one word, capitalise the prefix only.
  if (lang === 'id' && /^(di|ke|se)-\p{L}/u.test(w)) return w.replace(/^\p{Ll}/u, (c) => c.toUpperCase());
  // Hyphenated words: each part on its own (On-Site, Follow-Up, 20-Hour, Masing-Masing).
  return w.split('-').map((p, k) => part(p, lang, k > 0 || !first)).join('-');
}

function text(s, lang, state) {
  return s.replace(/\S+/g, (w) => {
    // "ban dalam" (inner tube) and "lebih dalam" (deeper): a noun and an adjective, not the preposition.
    const out = word(w, lang, state.first || (lang === 'id' && /^dalam\b/.test(w) && /^(ban|lebih)$/i.test(state.prev || '')));
    state.prev = w;
    if (/\p{L}/u.test(w)) state.first = /[:?!]$/.test(w);
    return out;
  });
}

function inner(html, lang) {
  const state = { first: true };
  let small = 0;
  return html.split(/(<[^>]+>)/).map((part) => {
    if (part.startsWith('<')) {
      if (/^<small\b/i.test(part)) small++;
      else if (/^<\/small>/i.test(part)) small--;
      return part;
    }
    return small ? part : text(part, lang, state);
  }).join('');
}

module.exports = function titleCase(html, lang) {
  if (!MINOR[lang]) return html;
  return html
    .replace(/(<(h[1-4])\b[^>]*>)([\s\S]*?)(<\/\2>)/gi, (m, open, tag, body, close) => open + inner(body, lang) + close)
    .replace(/(<(strong|span|b|p|a)\b[^>]*\bclass="(?:[^"]*\s)?tc(?:\s[^"]*)?"[^>]*>)([\s\S]*?)(<\/\2>)/gi, (m, open, tag, body, close) => open + inner(body, lang) + close);
};
module.exports.word = word;
