// Post text to HTML, shared by the build (src/lib/news.js) and the admin preview (src/admin/admin.js).
// Everything is escaped first. Supported: blank line = new paragraph, "## " = subheading, "- " = list, **bold**, https links.
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.newsFmt = make(); })(this, function () {
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); };
  var inline = function (s) {
    return esc(s).replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
      .replace(/https:\/\/[^\s<]+/g, function (u) { var end = (u.match(/(?:&quot;|&#39;|&gt;|&lt;|[).,;:!?])+$/) || [''])[0], url = u.slice(0, u.length - end.length); return '<a href="' + url + '" target="_blank" rel="noopener">' + url + '</a>' + end; });
  };
  var html = function (text) {
    var out = [], p = [], li = [];
    var flush = function () { if (p.length) out.push('<p>' + p.map(inline).join('<br>') + '</p>'); if (li.length) out.push('<ul>' + li.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul>'); p = []; li = []; };
    String(text || '').replace(/\r/g, '').split('\n').forEach(function (l) {
      l = l.trim();
      if (!l) flush();
      else if (/^## /.test(l)) { flush(); out.push('<h2>' + inline(l.slice(3)) + '</h2>'); }
      else if (/^[-•]( |$)/.test(l)) { if (p.length) flush(); if (l.slice(2)) li.push(l.slice(2)); }
      else { if (li.length) flush(); p.push(l); }
    });
    flush(); return out.join('\n');
  };
  return { esc: esc, html: html };
});
