// English pages use one spelling, "tire". Older guide and shop copy (and some brand texts) say "tyre":
// change it in visible text and readable attributes only. Links, class names, scripts and company names keep theirs.
const swap = (s) => s.replace(/(MRF |Bridgestone )?\btyre(s?)\b/gi, (m, company, pl) => (company ? m
  : (m === m.toUpperCase() ? 'TIRE' : m[0] === 'T' ? 'Tire' : 'tire') + pl));
module.exports = (html, lang) => {
  if (lang !== 'en') return html;
  return html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<[^>]+>)/).map((x) => {
    if (!x.startsWith('<')) return swap(x);
    if (/^<(script|style)/.test(x)) return x;
    return x.replace(/\s(alt|title|placeholder|aria-label|content)="([^"]*)"/g, (m, k, v) => (/^https?:/.test(v) ? m : ` ${k}="${swap(v)}"`))
      // The search text keeps both spellings, so either one finds the product.
      .replace(/\sdata-text="([^"]*)"/g, (m, v) => ` data-text="${v.replace(/\btyre(s?)\b/g, 'tire$1 tyre$1')}"`);
  }).join('');
};
