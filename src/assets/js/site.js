/* CPH V3 site behaviour. Progressive: every page works without this file.
   Motion only when the user has not asked for reduced motion. */
(function () {
  'use strict';
  var d = document, w = window, root = d.documentElement, body = d.body;
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = w.matchMedia('(pointer: fine)').matches;
  var desk = function () { return w.innerWidth >= 1100; };
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  /* ---------- Header: solid after the hero, hides on scroll down ---------- */
  var hdr = $('[data-hdr]'), lastY = 0, fab = $('[data-fab]'), cta = $('.cta');
  function onScroll() {
    var y = w.scrollY;
    if (hdr) {
      hdr.classList.toggle('is-solid', y > 40);
      hdr.classList.toggle('is-hidden', y > 400 && y > lastY + 4 && !body.classList.contains('menu-open') && !$('.nav-item.open'));
      if (y < lastY - 4) hdr.classList.remove('is-hidden');
    }
    if (fab) { var r = cta ? cta.getBoundingClientRect() : null; fab.classList.toggle('away', (r && r.top < w.innerHeight && r.bottom > 0) || (body.hasAttribute('data-hero') && y < w.innerHeight * 0.7)); }
    lastY = y;
  }
  w.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Mega menus: hover on desktop, click/keyboard everywhere ---------- */
  $$('[data-mega]').forEach(function (item) {
    var link = $('.nav-link', item), timer;
    function open(v) { $$('[data-mega].open').forEach(function (o) { if (o !== item) { o.classList.remove('open'); $('.nav-link', o).setAttribute('aria-expanded', 'false'); } }); item.classList.toggle('open', v); link.setAttribute('aria-expanded', v ? 'true' : 'false'); }
    item.addEventListener('mouseenter', function () { if (!fine) return; clearTimeout(timer); timer = setTimeout(function () { open(true); }, 90); });
    item.addEventListener('mouseleave', function () { clearTimeout(timer); timer = setTimeout(function () { open(false); }, 160); });
    link.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); open(true); var a = $('.mega a', item); if (a) a.focus(); } });
    item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) open(false); });
  });
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var o = $('[data-mega].open'); if (o) { o.classList.remove('open'); $('.nav-link', o).setAttribute('aria-expanded', 'false'); $('.nav-link', o).focus(); }
    if (body.classList.contains('menu-open')) toggleMenu(false);
  });

  /* ---------- Mobile sheet ---------- */
  var burger = $('[data-burger]');
  function toggleMenu(v) { body.classList.toggle('menu-open', v); burger.setAttribute('aria-expanded', v ? 'true' : 'false'); if (lenis) { if (v) lenis.stop(); else lenis.start(); } if (!v) burger.focus(); }
  if (burger) burger.addEventListener('click', function () { toggleMenu(!body.classList.contains('menu-open')); });
  $$('.sheet a').forEach(function (a) { a.addEventListener('click', function () { body.classList.remove('menu-open'); }); });

  /* ---------- Language links keep the query string (filters) ---------- */
  $$('[data-lang-link]').forEach(function (a) { if (location.search) a.href = a.href.split('?')[0] + location.search; });

  /* ---------- Smooth scroll (desktop pointer only) ---------- */
  var lenis = null;
  if (!reduce && fine && w.Lenis) {
    lenis = new w.Lenis({ duration: 1.1, smoothWheel: true });
    w.cphLenis = lenis;
    if (w.gsap && w.ScrollTrigger) {
      lenis.on('scroll', w.ScrollTrigger.update);
      w.gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      w.gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    }
    $$('a[href^="#"]').forEach(function (a) { a.addEventListener('click', function (e) { var t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -80 }); if (t.tabIndex < 0 && !t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); } }); });
  }

  /* ---------- Reveals ---------- */
  var rv = $$('.rv, .rv-img');
  if (reduce || !('IntersectionObserver' in w)) rv.forEach(function (el) { el.classList.add('rv-in'); });
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px', threshold: 0 });
    // Clipped images have no visible area, so reveal anything already on screen directly.
    rv.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < w.innerHeight && r.bottom >= 0) el.classList.add('rv-in'); else io.observe(el); });
  }

  /* ---------- Hero: photo sequence, headline, tire parallax ---------- */
  var seq = $('[data-hero-seq]');
  if (seq) {
    var figs = $$('figure', seq), cap = $('[data-hero-cap]'), i = 0;
    if (!reduce && figs.length > 1) setInterval(function () {
      if (d.hidden) return;
      figs[i].classList.remove('on'); i = (i + 1) % figs.length; figs[i].classList.add('on');
      if (cap) cap.textContent = figs[i].getAttribute('data-cap');
    }, 6000);
  }
  var G = w.gsap, ST = w.ScrollTrigger;
  if (G && ST && !reduce) {
    G.registerPlugin(ST);
    var tire = $('[data-hero-tire]');
    if (tire) {
      G.from(tire, { xPercent: 30, rotation: 12, opacity: 0, duration: 1.8, ease: 'power3.out', delay: 0.3 });
      G.to(tire, { yPercent: -18, rotation: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      G.to('.hero-media', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }
    $$('[data-parallax] img').forEach(function (img) { G.to(img, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: img.closest('.ph'), start: 'top top', end: 'bottom top', scrub: true } }); });

    /* Product chapters: pinned horizontal travel on wide screens */
    var pin = $('[data-chap-pin]'), track = $('[data-chap-track]');
    if (pin && track) {
      G.matchMedia().add('(min-width: 1100px)', function () {
        (function () {
          var dist = function () { return track.scrollWidth - w.innerWidth; };
          var tw = G.to(track, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: pin, start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
          $$('[data-chap-img]', track).forEach(function (im) { G.fromTo(im, { rotation: 8, scale: 0.9 }, { rotation: -6, scale: 1.05, ease: 'none', scrollTrigger: { trigger: im.parentNode, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } }); });
        })();
      });
    }

    /* Map: draw delivery lines */
    $$('[data-map] .ln').forEach(function (p, n) { var L = p.getTotalLength(); p.style.strokeDasharray = '3 5'; G.fromTo(p, { strokeDashoffset: L }, { strokeDashoffset: 0, duration: 2, ease: 'power2.out', delay: n * 0.15, scrollTrigger: { trigger: p.closest('[data-map]'), start: 'top 75%' } }); });
    $$('[data-map] .pin').forEach(function (g, n) { G.from(g, { opacity: 0, scale: 0, transformOrigin: 'center', duration: 0.6, ease: 'back.out(2)', delay: 0.3 + n * 0.1, scrollTrigger: { trigger: g.closest('[data-map]'), start: 'top 75%' } }); });

    /* Timeline progress */
    var tl = $('[data-tl]');
    if (tl) G.to('.tl-fill', { height: '100%', ease: 'none', scrollTrigger: { trigger: tl, start: 'top 60%', end: 'bottom 60%', scrub: true } });

    /* Count-up for hero numbers */
    $$('[data-count]').forEach(function (el) { var n = +el.getAttribute('data-count'), o = { v: 0 }; G.to(o, { v: n, duration: 1.6, ease: 'power2.out', delay: 0.6, onUpdate: function () { el.textContent = Math.round(o.v); } }); });
    w.addEventListener('load', function () { ST.refresh(); });
  }

  /* ---------- Industry switcher ---------- */
  var ind = $('[data-ind]');
  if (ind) {
    var links = $$('[data-ind-key]', ind), figs2 = $$('[data-ind-fig]', ind);
    var show = function (k) { links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-ind-key') === k); }); figs2.forEach(function (f) { f.classList.toggle('on', f.getAttribute('data-ind-fig') === k); }); };
    links.forEach(function (a) { var k = a.getAttribute('data-ind-key'); a.addEventListener('mouseenter', function () { show(k); }); a.addEventListener('focus', function () { show(k); }); });
  }

  /* ---------- Network: list <-> map pins ---------- */
  $$('[data-net]').forEach(function (net) {
    var btns = $$('[data-branch]', net), pins = $$('[data-pin]', net);
    var sel = function (k) { btns.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-branch') === k); }); pins.forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-pin') === k); }); };
    btns.forEach(function (b) { var k = b.getAttribute('data-branch'); b.addEventListener('mouseenter', function () { sel(k); }); b.addEventListener('focus', function () { sel(k); }); b.addEventListener('click', function () { var t = d.getElementById('fac-' + k); if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }); });
    pins.forEach(function (p) {
      var k = p.getAttribute('data-pin');
      p.addEventListener('mouseenter', function () { sel(k); }); p.addEventListener('focus', function () { sel(k); });
      var go = function () { var t = d.getElementById('fac-' + k); if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); else { var b = $('[data-branch="' + k + '"]', net); if (b) b.focus(); } };
      p.addEventListener('click', go); p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
  });

  /* ---------- Contact message builder ---------- */
  var mb = $('[data-msg-builder]');
  if (mb) mb.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = function (n) { return (mb.elements[n] && mb.elements[n].value || '').trim(); };
    var err = $('#m-need-e');
    if (!f('need')) { err.hidden = false; mb.elements.need.setAttribute('aria-invalid', 'true'); mb.elements.need.focus(); return; }
    err.hidden = true; mb.elements.need.removeAttribute('aria-invalid');
    var L = mb.dataset;
    var lines = [L.hello, '', f('need'), '', f('company') ? L.lCompany + ': ' + f('company') : '', f('name') ? L.lName + ': ' + f('name') : '', f('site') ? L.lSite + ': ' + f('site') : ''].filter(function (x, i, a) { return x !== '' || (i > 0 && a[i - 1] !== ''); });
    w.open('https://wa.me/' + L.wa + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
})();
