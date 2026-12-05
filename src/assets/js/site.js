// Site-wide behaviour: mobile menu, review-marker toggle, RFQ list (localStorage).
(function () {
  'use strict';

  // ---------- Mobile menu ----------
  var toggle = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('primary-nav');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });
    window.matchMedia('(min-width: 981px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
  }

  // ---------- Review markers ----------
  var rt = document.querySelector('[data-review-toggle]');
  if (rt) {
    var hidden = sessionStorage.getItem('cph-hide-review') === '1';
    var apply = function () {
      document.body.classList.toggle('hide-review', hidden);
      rt.textContent = hidden ? 'Show review tags' : 'Hide review tags';
      rt.setAttribute('aria-pressed', String(!hidden));
    };
    apply();
    rt.addEventListener('click', function () { hidden = !hidden; sessionStorage.setItem('cph-hide-review', hidden ? '1' : '0'); apply(); });
  }

  // Keep review notes inside the viewport.
  function placeNote(e) {
    var r = e.target.closest && e.target.closest('.review'); if (!r) return;
    var n = r.querySelector('.review-note'); n.style.left = '0px';
    requestAnimationFrame(function () {
      var over = n.getBoundingClientRect().right - (window.innerWidth - 12);
      if (over > 0) n.style.left = -over + 'px';
    });
  }
  document.addEventListener('mouseover', placeNote);
  document.addEventListener('focusin', placeNote);

  // ---------- RFQ list ----------
  var KEY = 'cph-rfq-list';
  var RFQ = window.CPHRFQ = {
    read: function () { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } },
    write: function (list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* storage unavailable */ } RFQ.sync(); },
    has: function (id) { return RFQ.read().some(function (x) { return x.id === id; }); },
    add: function (item) { var l = RFQ.read(); if (!l.some(function (x) { return x.id === item.id; })) { l.push(item); RFQ.write(l); } },
    remove: function (id) { RFQ.write(RFQ.read().filter(function (x) { return x.id !== id; })); },
    clear: function () { RFQ.write([]); },
    sync: function (bump) {
      var n = RFQ.read().length;
      document.querySelectorAll('[data-rfq-count]').forEach(function (el) {
        el.textContent = n;
        if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
      });
      document.querySelectorAll('[data-rfq-tray]').forEach(function (el) {
        el.classList.toggle('has-items', n > 0);
        el.setAttribute('aria-label', 'RFQ list, ' + n + (n === 1 ? ' item' : ' items'));
      });
      document.querySelectorAll('[data-rfq-add]').forEach(function (b) { b.setAttribute('aria-pressed', String(RFQ.has(b.dataset.id))); });
    },
  };

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-rfq-add]');
    if (!b) return;
    var id = b.dataset.id;
    if (RFQ.has(id)) RFQ.remove(id);
    else RFQ.add({ id: id, model: b.dataset.model, brand: b.dataset.brand, category: b.dataset.category, qty: '' });
    RFQ.sync(true);
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY) RFQ.sync(); });
  RFQ.sync();
})();
