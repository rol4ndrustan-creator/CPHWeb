// Post text to HTML, shared by the build (src/lib/news.js) and the admin preview (src/admin/admin.js).
// Everything is escaped first. Supported: blank line = new paragraph, "## " = subheading, "- " = list, **bold**, https links, and lines "| a | b |" = table (first line is the heading).
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.newsFmt = make(); })(this, function () {
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); };
  var inline = function (s) {
    return esc(s).replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
      // Sizes and grades such as 7.50-16 or GL-5 stay on one line.
      .replace(/https:\/\/[^\s<]+|\b[A-Z0-9.]{1,7}-\d[\d.]*\b/g, function (m) { return m.indexOf('https:') ? '<span class="nb">' + m + '</span>' : m; })
      .replace(/https:\/\/[^\s<]+/g, function (u) { var end = (u.match(/(?:&quot;|&#39;|&gt;|&lt;|[).,;:!?])+$/) || [''])[0], url = u.slice(0, u.length - end.length); return '<a href="' + url + '" target="_blank" rel="noopener">' + url + '</a>' + end; });
  };
  var html = function (text) {
    var out = [], p = [], li = [], tr = [];
    var flush = function () { if (p.length) out.push('<p>' + p.map(inline).join('<br>') + '</p>'); if (li.length) out.push('<ul>' + li.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul>'); 
      if (tr.length) out.push('<table>' + tr.map(function (r, i) { var c = i ? 'td' : 'th'; return (i ? '' : '<thead>') + '<tr>' + r.map(function (x) { return '<' + c + '>' + inline(x) + '</' + c + '>'; }).join('') + '</tr>' + (i ? '' : '</thead><tbody>'); }).join('') + '</tbody></table>');
      p = []; li = []; tr = [];
    };
    String(text || '').replace(/\r/g, '').split('\n').forEach(function (l) {
      l = l.trim();
      if (!l) flush();
      else if (/^## /.test(l)) { flush(); out.push('<h2>' + inline(l.slice(3)) + '</h2>'); }
      else if (/^\|.+\|$/.test(l)) { if (p.length || li.length) flush(); tr.push(l.slice(1, -1).split('|').map(function (x) { return x.trim(); })); }
      else if (/^[-•]( |$)/.test(l)) { if (p.length || tr.length) flush(); if (l.slice(2)) li.push(l.slice(2)); }
      else { if (li.length || tr.length) flush(); p.push(l); }
    });
    flush(); return out.join('\n');
  };
  return { esc: esc, html: html };
});
