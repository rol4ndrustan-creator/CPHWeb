// Site-wide behaviour: mobile navigation, mega menus, language switch that keeps the
// current filters, the mobile WhatsApp bar, and the comparison selection (localStorage).
(function () {
  'use strict';
  var body = document.body;

  // ---- Navigation ----
  var burger = document.querySelector('[data-burger]');
  var nav = document.getElementById('nav');
  function setNav(open) {
    burger.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    body.classList.toggle('nav-open', open);
  }
  if (burger) burger.addEventListener('click', function () { setNav(burger.getAttribute('aria-expanded') !== 'true'); });
  document.querySelectorAll('.nav-exp').forEach(function (b) {
    b.addEventListener('click', function () {
      var li = b.closest('.has-mega'); var open = !li.classList.contains('open');
      document.querySelectorAll('.has-mega.open').forEach(function (x) { if (x !== li) { x.classList.remove('open'); x.querySelector('.nav-exp').setAttribute('aria-expanded', 'false'); } });
      li.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (nav && nav.classList.contains('open')) { setNav(false); burger.focus(); }
    document.querySelectorAll('.has-mega.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('.nav-exp').setAttribute('aria-expanded', 'false'); });
    var a = document.activeElement; if (a && a.closest && a.closest('.mega')) a.closest('.has-mega').querySelector('.nav-link').focus();
  });

  // ---- Language links keep the query string and hash (filters, compare selection) ----
  document.querySelectorAll('[data-lang-link]').forEach(function (a) {
    a.addEventListener('click', function () { a.href = a.href.split(/[?#]/)[0] + location.search + location.hash; });
  });

  // ---- Mobile WhatsApp bar steps aside when the footer CTA is on screen ----
  var bar = document.querySelector('[data-wa-bar]'); var ftr = document.querySelector('.ftr-cta');
  if (bar && ftr && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { bar.classList.toggle('away', en[0].isIntersecting); }).observe(ftr);
  }

  // ---- Comparison selection ----
  var KEY = 'cph-compare';
  var CMP = window.CPHCompare = {
    read: function () { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } },
    write: function (l) { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) { /* private mode */ } CMP.sync(); },
    toggle: function (id, cat) {
      var l = CMP.read();
      if (l.some(function (x) { return x.id === id; })) l = l.filter(function (x) { return x.id !== id; });
      else {
        if (l.length && l[0].cat !== cat) l = [];          // one category at a time
        if (l.length >= 4) l.shift();                        // keep the latest four
        l.push({ id: id, cat: cat });
      }
      CMP.write(l);
    },
    sync: function () {
      var l = CMP.read(); var ids = l.map(function (x) { return x.id; });
      document.querySelectorAll('[data-compare]').forEach(function (b) { b.setAttribute('aria-pressed', String(ids.indexOf(b.dataset.compare) !== -1)); });
      var tray = document.querySelector('[data-cmp-tray]');
      if (tray) {
        tray.hidden = l.length === 0;
        var cnt = tray.querySelector('[data-cmp-count]'); if (cnt) cnt.textContent = (tray.dataset.tpl || '{n}').replace('{n}', l.length);
        var open = tray.querySelector('[data-cmp-open]'); if (open) open.href = open.href.split('?')[0] + '?ids=' + encodeURIComponent(ids.join(','));
      }
    },
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-compare]'); if (b) { CMP.toggle(b.dataset.compare, b.dataset.category); return; }
    if (e.target.closest('[data-cmp-clear]')) CMP.write([]);
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY) CMP.sync(); });

  // ---- Shared data bundle (products, equipment, strings) for pages that need it ----
  window.CPHData = body.dataset.bundle ? fetch(body.dataset.bundle).then(function (r) { return r.json(); }).then(function (d) { window.CPH_T = d.t; CMP.sync(); return d; }) : Promise.resolve(null);
  // A small strings table for pages without a bundle
  window.CPH_T = window.CPH_T || {};
  CMP.sync();

  // WhatsApp message helper shared by the tools
  window.CPHwa = function (num, lines) { return 'https://wa.me/' + num + '?text=' + encodeURIComponent(lines.filter(function (x) { return x !== null && x !== undefined; }).join('\n')); };
})();
