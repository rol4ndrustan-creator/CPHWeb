// Public address for links in WhatsApp messages: swaps the build base for the address the build was given (ctx.pubBase).
window.CPHpub = function (href) {
  var a = document.createElement('a'); a.href = href || location.href.split('#')[0];
  var base = (document.body && document.body.dataset.base) || '/';
  var path = a.pathname.indexOf(base) === 0 ? a.pathname.slice(base.length) : a.pathname.replace(/^\//, '');
  return ((document.body && document.body.dataset.pub) || location.origin + base) + path;
};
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
  // The page head's own WhatsApp button: while it is on screen the floating one stays away (no two of the same action).
  var ownWa = $('.ph [data-wa], .hero [data-wa]'), ownSeen = false;
  if (fab && ownWa && 'IntersectionObserver' in w) new IntersectionObserver(function (e) { ownSeen = e[0].isIntersecting; onScroll(); }).observe(ownWa);
  function onScroll() {
    var y = w.scrollY;
    if (hdr) {
      hdr.classList.toggle('is-solid', y > 40);
      hdr.classList.toggle('is-hidden', y > 400 && y > lastY + 4 && !body.classList.contains('menu-open') && !$('.nav-item.open'));
      if (y < lastY - 4) hdr.classList.remove('is-hidden');
      body.classList.toggle('hdr-up', hdr.classList.contains('is-hidden'));
    }
    if (fab) { var r = cta ? cta.getBoundingClientRect() : null; fab.classList.toggle('away', ownSeen || (r && r.top < w.innerHeight && r.bottom > 0) || (body.hasAttribute('data-hero') && y < w.innerHeight * 0.7)); }
    lastY = y;
  }
  w.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Mega menus: hover on desktop, click/keyboard everywhere ---------- */
  $$('[data-mega]').forEach(function (item) {
    var link = $('.nav-link', item);
    item._t = null;
    // Opening one menu closes the others and cancels their pending timers;
    // closing a menu only ever touches itself.
    function open(v) {
      if (v) $$('[data-mega]').forEach(function (o) { if (o !== item) { clearTimeout(o._t); o.classList.remove('open'); $('.nav-link', o).setAttribute('aria-expanded', 'false'); } });
      item.classList.toggle('open', v); link.setAttribute('aria-expanded', v ? 'true' : 'false');
    }
    // Moving from one open menu to the next switches at once; from closed, a short delay avoids flicker.
    function hover() { if (!fine) return; clearTimeout(item._t); if (item.classList.contains('open')) return; item._t = setTimeout(function () { open(true); }, $('[data-mega].open') ? 0 : 80); }
    item.addEventListener('mouseenter', hover);
    item.addEventListener('mousemove', hover); // re-arms if the header slid in under a resting pointer
    item.addEventListener('mouseleave', function () { clearTimeout(item._t); item._t = setTimeout(function () { open(false); }, 200); });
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
  var sheetT = $$('[data-sheet-t]');
  sheetT.forEach(function (b) { b.addEventListener('click', function () { var v = b.getAttribute('aria-expanded') !== 'true'; sheetT.forEach(function (o) { var on = v && o === b; o.setAttribute('aria-expanded', on); d.getElementById(o.getAttribute('aria-controls')).hidden = !on; }); }); });
  $$('.sheet a').forEach(function (a) { a.addEventListener('click', function () { body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); if (lenis) lenis.start(); }); });

  /* ---------- Folded blocks: a link to one, or to something inside it, opens it ---------- */
  function openFold() {
    var el = location.hash.length > 1 && d.getElementById(decodeURIComponent(location.hash.slice(1))); if (!el) return;
    var own = el.matches('details') ? el : $('.wrap > .fold:only-child', el), up = el.closest('details');
    [own, up].forEach(function (x) { if (x && !x.open) { x.open = true; el.scrollIntoView(); } });
  }
  w.addEventListener('hashchange', openFold); openFold();

  /* ---------- Language list closes on a click elsewhere or Escape ---------- */
  var langM = $('[data-lang-m]');
  if (langM) {
    d.addEventListener('click', function (e) { if (!langM.contains(e.target)) langM.open = false; });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && langM.open) { langM.open = false; $('summary', langM).focus(); } });
  }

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
    // Remotion hero film (video/): plays when motion is allowed and the connection is not on data saver.
    var film = $('[data-hero-film]', seq), conn = navigator.connection || {};
    if (film && !reduce && !conn.saveData) {
      var tall = w.innerHeight > w.innerWidth * 1.05, base = film.getAttribute(tall ? 'data-tall' : 'data-wide');
      var canWebm = film.canPlayType('video/webm; codecs="vp9"');
      film.src = base + (canWebm ? '.webm' : '.mp4');
      film.addEventListener('playing', function () { seq.classList.add('has-film'); }, { once: true });
      var shot = parseFloat(film.getAttribute('data-shot')) || 3.5, last = -1, caps = figs.map(function (x) { return x.getAttribute('data-cap'); });
      film.addEventListener('timeupdate', function () { var k = Math.floor(film.currentTime / shot) % caps.length; if (k !== last && cap) { last = k; cap.textContent = caps[k]; } });
      var p = film.play(); if (p && p.catch) p.catch(function () {});
      figs = [];
    }
    if (!reduce && figs.length > 1) setInterval(function () {
      if (d.hidden) return;
      figs[i].classList.remove('on'); i = (i + 1) % figs.length; figs[i].classList.add('on');
      if (cap) cap.textContent = figs[i].getAttribute('data-cap');
    }, 6000);
  }
  /* "Cara kami bekerja di lapangan" (About): tabs switch the scene; a scene's motion runs once per selection.
     Tabs work with or without motion; with reduced motion the overlays show their final frame. */
  var cw = $('[data-cw]');
  if (cw) {
    var cwTabs = $$('[data-cw-tab]', cw), cwScenes = $$('[data-cw-scene]', cw), cwPanels = $$('[data-cw-panel]', cw), cwT;
    var cwPlay = function (sc) { sc.classList.remove('play'); void sc.getBoundingClientRect(); sc.classList.add('play'); };
    var cwShow = function (k) {
      cwTabs.forEach(function (t) { var on = t.getAttribute('data-cw-tab') === k; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; });
      cwPanels.forEach(function (p) { p.hidden = p.getAttribute('data-cw-panel') !== k; });
      var next;
      cwScenes.forEach(function (sc) { var on = sc.getAttribute('data-cw-scene') === k; sc.classList.toggle('on', on); sc.classList.remove('play'); if (on) next = sc; });
      clearTimeout(cwT);
      if (!reduce && next) cwT = setTimeout(function () { cwPlay(next); }, 200);
    };
    cwPanels.forEach(function (p, i) { p.hidden = i > 0; }); cw.classList.add('cw-ready');
    if (!reduce && 'IntersectionObserver' in w) {
      cw.classList.add('cw-js');
      var cwIo = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return; cwIo.disconnect();
        var cur = cwScenes.filter(function (sc) { return sc.classList.contains('on'); })[0];
        if (cur && !cur.classList.contains('play')) cwPlay(cur);
      }, { threshold: 0.45 });
      cwIo.observe($('.cw-stage', cw));
    }
    cwTabs.forEach(function (t, i) {
      t.addEventListener('click', function () { cwShow(t.getAttribute('data-cw-tab')); });
      t.addEventListener('keydown', function (e) {
        var n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: cwTabs.length - 1 }[e.key];
        if (n === undefined) return; e.preventDefault();
        var nt = cwTabs[(n + cwTabs.length) % cwTabs.length]; nt.focus(); cwShow(nt.getAttribute('data-cw-tab'));
      });
    });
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

  /* ---------- Network: pin or city button changes the panel; the map moves to the city ---------- */
  var nx = $('[data-nx]');
  if (nx) {
    var nxSvg = $('.map svg', nx), nxRaf = 0;
    var nxView = function (to) {
      var from = nxSvg.getAttribute('viewBox').split(' ').map(Number), t0 = 0;
      cancelAnimationFrame(nxRaf);
      if (reduce) { nxSvg.setAttribute('viewBox', to.join(' ')); return; }
      nxRaf = requestAnimationFrame(function step(t) {
        t0 = t0 || t; var k = Math.min(1, (t - t0) / 700), e = 1 - Math.pow(1 - k, 3);
        nxSvg.setAttribute('viewBox', from.map(function (v, i) { return (v + (to[i] - v) * e).toFixed(2); }).join(' '));
        if (k < 1) nxRaf = requestAnimationFrame(step);
      });
    };
    var nxSel = function (k, move) {
      $$('[data-branch]', nx).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-branch') === k); });
      $$('.nx-p', nx).forEach(function (p) { p.classList.toggle('on', p.id === 'fac-' + k); });
      $$('[data-pin]', nx).forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-pin') === k); });
      nx.setAttribute('data-at', k);
      if (move) { var c = $('[data-pin="' + k + '"] .dot', nx); nxView([+c.getAttribute('cx') - 280, +c.getAttribute('cy') - 139, 560, 322]); }
    };
    $$('[data-branch]', nx).forEach(function (b) { b.addEventListener('click', function () { nxSel(b.getAttribute('data-branch'), true); }); });
    $$('[data-pin]', nx).forEach(function (p) {
      var go = function () { nxSel(p.getAttribute('data-pin'), true); };
      p.addEventListener('click', go);
      p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    var nxHash = function () { var m = /^#fac-([a-z]+)$/.exec(location.hash); if (!m || !d.getElementById('fac-' + m[1])) return false; nxSel(m[1], true); nx.scrollIntoView(); return true; };
    w.addEventListener('hashchange', nxHash); if (!nxHash()) nxSel('makassar', false);
  }

  /* ---------- Services: a table row shows its working beside the table (under the row on phones) ---------- */
  var sx = $('[data-sx]');
  if (sx) {
    var sxHome = $('.sx-ds', sx), sxRow = d.createElement('tr'), sxCell = d.createElement('td'), sxNarrow = w.matchMedia('(max-width: 959px)');
    sxRow.className = 'sx-in'; sxCell.colSpan = 4; sxRow.appendChild(sxCell);
    var sxSel = function (k) {
      $$('.sx-d', sx).forEach(function (x) { if (x.parentNode !== sxHome) sxHome.appendChild(x); x.classList.toggle('on', x.id === 'case-' + k); });
      sxRow.remove();
      $$('[data-case]', sx).forEach(function (r) {
        var on = r.getAttribute('data-case') === k; r.classList.toggle('on', on); $('button', r).setAttribute('aria-expanded', on);
        if (on && sxNarrow.matches) { sxCell.appendChild(d.getElementById('case-' + k)); r.after(sxRow); }
      });
    };
    var sxCur = function () { var r = $('[data-case].on', sx); return r && r.getAttribute('data-case'); };
    $$('[data-case]', sx).forEach(function (r) { r.addEventListener('click', function () { var k = r.getAttribute('data-case'); sxSel(sxNarrow.matches && sxCur() === k ? '' : k); }); });
    var sxFit = function () { sxSel(sxNarrow.matches ? '' : sxCur() || 'lubricant-analysis'); };
    sxNarrow.addEventListener('change', sxFit); if (sxNarrow.matches) sxFit();
  }

  /* ---------- Row of buttons, each opens one block below; a link to the block opens it too ---------- */
  $$('[data-mr]').forEach(function (mr) {
    var bs = $$('.mr-b button', mr);
    var open = function (id) { bs.forEach(function (b) { var on = b.getAttribute('aria-controls') === id; b.setAttribute('aria-expanded', on); d.getElementById(b.getAttribute('aria-controls')).classList.toggle('on', on); }); if (w.ScrollTrigger) w.ScrollTrigger.refresh(); };
    bs.forEach(function (b) { b.addEventListener('click', function () { open(b.getAttribute('aria-expanded') === 'true' && mr.getAttribute('data-mr') !== 'tabs' ? '' : b.getAttribute('aria-controls')); }); });
    var hash = function () { var el = location.hash.length > 1 && d.getElementById(location.hash.slice(1)), p = el && el.closest('.mr-p'); if (p && mr.contains(p)) { open(p.id); el.scrollIntoView(); } };
    w.addEventListener('hashchange', hash); hash();
  });

  /* ---------- Company timeline: a year changes the photo and the story in place ---------- */
  var tl = $('[data-hy]');
  if (tl) $$('[data-y]', tl).forEach(function (b) { b.addEventListener('click', function () {
    $$('[data-y]', tl).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    $$('.hy-p', tl).forEach(function (p) { p.classList.toggle('on', p.id === b.getAttribute('aria-controls')); });
  }); });

  /* ---------- Awards: the large photo changes on its own until the visitor picks one; buttons filter by brand ---------- */
  var aw = $('[data-aw]');
  if (aw) {
    var awA = $$('.aw-ph a', aw), awBig = $('[data-big]', aw), awBtn = $('[data-aw-pause]', aw), awBox = $('.aw-big', aw), awAt = 0, awG = 'all', awAuto = !reduce, awOn = false, awHover = false;
    var awShow = function (k) {
      var a = awA[k], n = new Image(); awAt = k; awA.forEach(function (x) { if (x === a) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
      n.onload = function () { if (awA[awAt] !== a) return; awBig.src = a.href; $('.aw-cap [data-by]', aw).textContent = a.getAttribute('data-by'); $('.aw-cap [data-t]', aw).textContent = a.getAttribute('data-t'); $('[data-full]', aw).href = a.href; awBox.classList.remove('sw'); void awBox.offsetWidth; awBox.classList.add('sw'); }; n.src = a.href;
    };
    var awFits = function (a) { return awG === 'all' || a.parentNode.getAttribute('data-g') === awG; };
    var awStep = function () { for (var j = 1; j <= awA.length; j++) { var k = (awAt + j) % awA.length; if (awFits(awA[k])) { if (k !== awAt) awShow(k); return; } } };
    var awMark = function () { awBtn.classList.toggle('is-off', !awAuto); awBtn.setAttribute('aria-label', awBtn.getAttribute(awAuto ? 'data-stop' : 'data-play')); };
    awBtn.hidden = reduce; awMark();
    awBtn.addEventListener('click', function () { awAuto = !awAuto; awMark(); });
    awA.forEach(function (a, k) { a.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); awAuto = false; awMark(); awShow(k); var r = awBox.getBoundingClientRect(); if (r.top < 60 || r.top > w.innerHeight * .7) awBox.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); }); });
    var awW = $('.aw-w', aw); ['mouseenter', 'mouseleave'].forEach(function (v, j) { awW.addEventListener(v, function () { awHover = !j; }); });
    if ('IntersectionObserver' in w) new IntersectionObserver(function (es) { awOn = es[es.length - 1].isIntersecting; }, { threshold: .3 }).observe(awBox);
    if (!reduce) setInterval(function () { if (awAuto && awOn && !awHover && !d.hidden) awStep(); }, 3800);
    $$('[data-f]', aw).forEach(function (b) { b.addEventListener('click', function () {
      awG = b.getAttribute('data-f'); $$('[data-f]', aw).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      $$('.aw-ph li', aw).forEach(function (x) { x.classList.toggle('dim', !awFits(x.firstElementChild)); });
      awW.hidden = !awA.some(awFits); if (!awW.hidden && !awFits(awA[awAt])) awStep();
      aw.classList.toggle('one', awG !== 'all');
      $$('.aw-cards:not(.aw-rest *) > .aw-card, .aw-rest', aw).forEach(function (x) { var on = awG === 'all' || x.getAttribute('data-g') === awG; x.hidden = !on; [x].concat($$('details', x)).forEach(function (y) { if (y.matches('details')) y.open = on && awG !== 'all'; }); });
    }); });
  }

  /* ---------- Customers: a sector lights up its companies ---------- */
  var kx = $('[data-kx]');
  if (kx) $$('[data-kx-f]', kx).forEach(function (b) { b.addEventListener('click', function () {
    var g = b.getAttribute('data-kx-f');
    $$('[data-kx-f]', kx).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    $$('.kx-w li', kx).forEach(function (x) { var on = x.getAttribute('data-g') === g; x.classList.toggle('dim', !!g && !on); x.classList.toggle('hi', !!g && on); });
    $$('.kx-b', kx).forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-kx-p') === g); });
  }); });

  /* ---------- Resources: a title in the list opens its text beside it; a link to the title opens it too ---------- */
  var lx = $('[data-lx]');
  if (lx) {
    var lxA = $$('.lx-a', lx), lxN = w.matchMedia('(max-width: 959px)');
    var lxOpen = function (id) { lxA.forEach(function (a) { var on = a.getAttribute('aria-controls') === id; a.setAttribute('aria-expanded', on); d.getElementById(a.getAttribute('aria-controls')).classList.toggle('on', on); }); };
    lxA.forEach(function (a) { a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault();
      lxOpen(lxN.matches && a.getAttribute('aria-expanded') === 'true' ? '' : a.getAttribute('aria-controls'));
      if (lxN.matches && a.getBoundingClientRect().top < 70) a.scrollIntoView();
    }); });
    var lxH = function () { var x = d.getElementById(location.hash.slice(1)); if (x && x.classList.contains('lx-p')) { lxOpen(x.id); (lxN.matches ? x.previousElementSibling : lx).scrollIntoView(); } };
    if (lxN.matches) lxOpen(''); w.addEventListener('hashchange', lxH); lxH();
  }

  /* ---------- Brand pages: a row shows its product beside the table (wide screens); on phones the row opens the product ---------- */
  var bp = $('[data-bp]');
  if (bp) {
    var bpAll = $('[data-bp-all]', bp); if (bpAll) { bp.classList.add('cut'); bpAll.addEventListener('click', function () { bp.classList.remove('cut'); bpAll.hidden = true; }); }
    $$('[data-bp-row]', bp).forEach(function (r) { r.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || (e.target.closest('a') && !e.target.closest('th'))) return;
      if (w.matchMedia('(max-width: 1023px)').matches) { if (!e.target.closest('a')) $('th a', r).click(); return; }
      e.preventDefault();
      $$('[data-bp-row]', bp).forEach(function (x) { x.classList.toggle('on', x === r); });
      $$('.bp-p', bp).forEach(function (x) { x.classList.toggle('on', x.id === 'bp-' + r.getAttribute('data-bp-row')); });
    }); });
  }

  /* ---------- Choose by need: a column (size, grade or use) brings its products to the top ---------- */
  var nd = $('[data-nq]');
  if (nd) {
    var ndB = $('tbody', nd), ndR = $$('tr', ndB), ndAll = $('[data-nq-all]', nd), ndN = w.matchMedia('(max-width: 859px)'), ndKey = nd.getAttribute('data-nq');
    var ndDraw = function (key, open) {
      ndKey = key; var hit = function (r) { return r.getAttribute('data-nq-r').split(' ').indexOf(key) > -1; };
      var on = ndR.filter(hit), off = ndR.filter(function (r) { return !hit(r); }), max = ndN.matches ? on.length : Math.max(8, on.length);
      on.concat(off).forEach(function (r, i) { ndB.appendChild(r); r.classList.toggle('on', i < on.length); r.toggleAttribute('data-late', i >= max); });
      $$('[data-c]', nd).forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-c') === key); });
      $$('[data-nq-c]', nd).forEach(function (b) { var y = b.getAttribute('data-nq-c') === key; b.setAttribute('aria-pressed', y); b.parentNode.classList.toggle('on', y); });
      $$('[data-nq-p]', nd).forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-nq-p') === key); });
      nd.classList.toggle('cut', !open); ndAll.hidden = open || ndR.length <= max;
    };
    $$('[data-nq-c]', nd).forEach(function (b) { b.addEventListener('click', function () { ndDraw(b.getAttribute('data-nq-c')); }); });
    ndAll.addEventListener('click', function () { ndDraw(ndKey, true); });
    ndN.addEventListener('change', function () { ndDraw(ndKey); }); ndDraw(ndKey);
  }

  /* ---------- Contact: choices write the WhatsApp message ---------- */
  var mb = $('[data-msg-builder]');
  if (mb) {
    var mbText = function () {
      var L = mb.dataset, f = function (n) { return (mb.elements[n] && mb.elements[n].value || '').trim(); }, line = function (l, v) { return v ? l + ': ' + v : null; };
      var prod = $$('[name=prod]:checked', mb).map(function (x) { return x.value; }).join(', ');
      return [L.hello, '', line(L.lProd, prod), line(L.lUse, f('use')), line(L.lNeed, f('need')), line(L.lSite, f('site')), line(L.lName, f('name')), line(L.lCompany, f('company')), '', L.ask]
        .filter(function (x) { return x !== null; }).filter(function (x, i, a) { return x !== '' || a[i - 1] !== ''; }).join('\n');
    };
    var mbDraw = function () { $('[data-preview]', mb).textContent = mbText(); if (mb.elements.need.value.trim()) { $('#m-need-e').hidden = true; mb.elements.need.removeAttribute('aria-invalid'); } };
    mb.addEventListener('input', mbDraw); mb.addEventListener('change', mbDraw); mbDraw();
    mb.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!mb.elements.need.value.trim()) { $('#m-need-e').hidden = false; mb.elements.need.setAttribute('aria-invalid', 'true'); mb.elements.need.focus(); return; }
      w.open('https://wa.me/' + mb.dataset.wa + '?text=' + encodeURIComponent(mbText()), '_blank', 'noopener');
    });
  }
})();

/* =====================================================================
   Motion layer: tabs, split headings, counters, scroll progress, magnetic
   buttons, card tilt, image growth, pinned timeline, stacked facility cards.
   Everything degrades to plain, visible content without JS or with
   reduced motion.
   ===================================================================== */
(function () {
  'use strict';
  var d = document, w = window, body = d.body;
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = w.matchMedia('(pointer: fine)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var G = w.gsap, ST = w.ScrollTrigger;

  /* ---------- Tabs (industry product groups) ---------- */
  $$('[data-tabs]').forEach(function (box, bi) {
    var panels = $$('.tab-panel', box); if (panels.length < 2) return;
    var list = d.createElement('div'); list.className = 'tab-list'; list.setAttribute('role', 'tablist');
    var ink = d.createElement('span'); ink.className = 'tab-ink'; ink.setAttribute('aria-hidden', 'true'); list.appendChild(ink);
    var tabs = panels.map(function (p, i) {
      var b = d.createElement('button'); b.type = 'button'; b.className = 'tab'; b.id = 'tab-' + bi + '-' + i;
      b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', p.id);
      b.innerHTML = '<span></span><small></small>'; b.firstChild.textContent = p.getAttribute('data-tab'); b.lastChild.textContent = p.getAttribute('data-tab-count') || '';
      p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id); p.tabIndex = 0;
      list.appendChild(b); return b;
    });
    box.insertBefore(list, panels[0]); box.classList.add('tabs-on');
    function sel(i, focus) {
      tabs.forEach(function (b, k) { var on = k === i; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; panels[k].hidden = !on; });
      ink.style.width = tabs[i].offsetWidth + 'px'; ink.style.transform = 'translateX(' + tabs[i].offsetLeft + 'px)';
      if (focus) tabs[i].focus();
      if (!reduce) { panels[i].classList.remove('tab-in'); void panels[i].offsetWidth; panels[i].classList.add('tab-in'); }
    }
    tabs.forEach(function (b, i) {
      b.addEventListener('click', function () { sel(i); });
      b.addEventListener('keydown', function (e) {
        var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (e.key === 'Home') k = -i; if (e.key === 'End') k = tabs.length - 1 - i;
        if (k !== undefined) { e.preventDefault(); sel((i + k + tabs.length) % tabs.length, true); }
      });
    });
    sel(0); w.addEventListener('resize', function () { var i = tabs.findIndex(function (b) { return b.getAttribute('aria-selected') === 'true'; }); ink.style.width = tabs[i].offsetWidth + 'px'; ink.style.transform = 'translateX(' + tabs[i].offsetLeft + 'px)'; });
  });

  /* ---------- Swipe rows (phones): dots that follow and steer the scroll ---------- */
  [['[data-chap-track]', 1099]].forEach(function (cfg) {
    var row = $(cfg[0]); if (!row || w.innerWidth > cfg[1]) return;
    var items = Array.prototype.slice.call(row.children); if (items.length < 2) return;
    var dots = d.createElement('div'); dots.className = 'dots'; dots.setAttribute('aria-hidden', 'true');
    items.forEach(function (it, i) { var b = d.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.addEventListener('click', function () { row.scrollTo({ left: it.offsetLeft - row.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' }); }); dots.appendChild(b); });
    row.parentNode.insertBefore(dots, row.nextSibling);
    var set = function () { var c = row.scrollLeft + row.clientWidth / 2, k = 0; items.forEach(function (it, i) { if (it.offsetLeft - row.offsetLeft <= c) k = i; }); Array.prototype.forEach.call(dots.children, function (b, i) { b.classList.toggle('on', i === k); }); };
    row.addEventListener('scroll', set, { passive: true }); set();
  });

  if (reduce) return;

  /* ---------- Scroll progress ---------- */
  var bar = d.createElement('div'); bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); body.appendChild(bar);
  var tick = false;
  w.addEventListener('scroll', function () { if (tick) return; tick = true; requestAnimationFrame(function () { var m = d.documentElement.scrollHeight - w.innerHeight; bar.style.transform = 'scaleX(' + (m > 0 ? w.scrollY / m : 0) + ')'; tick = false; }); }, { passive: true });

  /* ---------- Flows: the connector draws once the steps arrive ---------- */
  $$('[data-flow]').forEach(function (f) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { f.classList.add('flow-in'); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(f);
  });

  /* ---------- Split headings: words rise out of a mask ---------- */
  $$('.sh h2, h2.h-l, h2.h-xl, .cta h2').forEach(function (h) {
    if (h.closest('.hero') || h.getBoundingClientRect().top < w.innerHeight) return;
    var i = 0;
    (function walk(node) {
      $$(':scope > *', node).length; // keep elements intact
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var parts = n.textContent.split(/(\s+)/), frag = d.createDocumentFragment();
          parts.forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(d.createTextNode(t)); return; }
            var o = d.createElement('span'); o.className = 'w'; var inn = d.createElement('span'); inn.textContent = t; inn.style.setProperty('--i', i++); o.appendChild(inn); frag.appendChild(o);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && !/^(BR|SVG|IMG)$/.test(n.nodeName)) walk(n);
      });
    })(h);
    h.classList.add('split');
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { h.classList.add('split-in'); io.disconnect(); } }); }, { rootMargin: '0px 0px -10% 0px' });
    io.observe(h);
  });

  /* ---------- Counters: any figure in stats strips counts up once ---------- */
  $$('.facts b, .hero-strip b, .values b, .grp-strip b, [data-countup]').forEach(function (el) {
    // Figures already on screen at load stay still: animating them would delay the largest paint.
    if (el.hasAttribute('data-count') || el.children.length || el.getBoundingClientRect().top < w.innerHeight) return;
    var txt = el.textContent, m = txt.match(/\d[\d.,]*/); if (!m) return;
    var raw = m[0], sep = /\d[.,]\d{3}/.test(raw) ? raw.replace(/\d/g, '').charAt(0) : '';
    var n = parseInt(raw.replace(/[.,]/g, ''), 10); if (!n || n < 4 || /^(19|20)\d\d$/.test(raw)) return;
    var fmt = function (v) { var s = String(Math.round(v)); return sep ? s.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : s; };
    var run = function () {
      var t0 = performance.now(), dur = 1400;
      (function f(t) { var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = txt.replace(raw, fmt(n * e)); if (p < 1) requestAnimationFrame(f); })(t0);
    };
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); run(); } }, { threshold: 0.6 });
    io.observe(el);
  });

  if (!fine) return mobileOnly();

  /* ---------- Magnetic primary buttons ---------- */
  $$('.btn-red, .btn-wa, .hdr-cta').forEach(function (b) {
    b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); var x = (e.clientX - r.left - r.width / 2) * 0.22, y = (e.clientY - r.top - r.height / 2) * 0.3; b.style.transform = 'translate(' + x + 'px,' + y + 'px)'; });
    b.addEventListener('pointerleave', function () { b.style.transform = ''; });
  });

  /* ---------- Card tilt with a moving light ---------- */
  $$('.pc, .svc-card, .res-card, .ind-card').forEach(function (c) {
    c.classList.add('tilt');
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--rx', ((0.5 - y) * 6).toFixed(2) + 'deg'); c.style.setProperty('--ry', ((x - 0.5) * 8).toFixed(2) + 'deg');
      c.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    });
    c.addEventListener('pointerleave', function () { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
  });

  /* ---------- Product stage follows the pointer ---------- */
  var stage = $('.pd-stage');
  if (stage) { var im = $('img', stage); stage.addEventListener('pointermove', function (e) { var r = stage.getBoundingClientRect(); var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; im.style.transform = 'perspective(900px) rotateY(' + (x * 18) + 'deg) rotateX(' + (-y * 12) + 'deg) scale(1.04)'; }); stage.addEventListener('pointerleave', function () { im.style.transform = ''; }); }

  /* ---------- Industry list: photo follows the cursor ---------- */
  var hub = $('.ind-list');
  if (hub && G) {
    var fl = d.createElement('div'); fl.className = 'float-img'; fl.setAttribute('aria-hidden', 'true'); body.appendChild(fl);
    var fx = G.quickTo(fl, 'x', { duration: 0.5, ease: 'power3' }), fy = G.quickTo(fl, 'y', { duration: 0.5, ease: 'power3' });
    $$('a', hub).forEach(function (a) {
      var src = a.getAttribute('data-img'); if (!src) return;
      a.addEventListener('pointerenter', function () { fl.style.backgroundImage = 'url(' + src + ')'; fl.classList.add('on'); });
      a.addEventListener('pointerleave', function () { fl.classList.remove('on'); });
      a.addEventListener('pointermove', function (e) { fx(e.clientX + 24); fy(e.clientY - 120); });
    });
  }

  scrollScenes();

  function mobileOnly() { scrollScenes(); }

  function scrollScenes() {
    if (!G || !ST) return;
    G.registerPlugin(ST);
    var mm = G.matchMedia();

    /* Photos open from an inset frame to full size as they scroll in */
    $$('[data-grow]').forEach(function (el) {
      G.fromTo(el, { clipPath: 'inset(9% 7% 9% 7% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 35%', scrub: 0.6 } });
      var img = $('img', el); if (img) G.fromTo(img, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    /* Product cut-outs spin in as their card or chapter arrives */
    $$('.cat-hero-img img').forEach(function (img) {
      G.fromTo(img, { rotation: -8, yPercent: 8 }, { rotation: 4, yPercent: -6, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    /* Big section numerals drift */
    $$('.chap-num').forEach(function (n) { G.fromTo(n, { yPercent: 10 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: n.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }); });

    w.addEventListener('load', function () { ST.refresh(); });
  }
})();

/* =====================================================================
   Service samples and industry savings simulator
   ===================================================================== */
(function () {
  var d = document, all = function (s) { return Array.prototype.slice.call(d.querySelectorAll(s)); };
  var io = 'IntersectionObserver' in window;
  all('[data-show]').forEach(function (s) {
    if (!io) { s.classList.add('show-in'); } else {
      var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { s.classList.add('show-in'); o.disconnect(); } }, { threshold: 0.25 });
      o.observe(s);
    }
    // Pointing at a numbered point lights up the matching marker(s) in the sample
    all.call(null, '[data-show] [data-pt]').filter(function (li) { return s.contains(li); }).forEach(function (li) {
      var n = li.getAttribute('data-pt'), on = function (v) { li.classList.toggle('on', v); s.querySelectorAll('.mk[data-n="' + n + '"]').forEach(function (m) { m.classList.toggle('on', v); }); };
      li.addEventListener('mouseenter', function () { on(true); }); li.addEventListener('mouseleave', function () { on(false); });
      li.addEventListener('focus', function () { on(true); }); li.addEventListener('blur', function () { on(false); });
    });
  });
  // Saving = 1 - 1 / (1 + x): a longer life or interval spreads the same cost over more km, hours or months.
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  all('[data-sim]').forEach(function (el) {
    var r = el.querySelector('input'), inp = el.querySelector('.sim-in'), out = el.querySelector('.sim-out b'), bar = el.querySelector('.after i'), shown = 0, raf;
    var pct = function (x) { return Math.round((1 - 1 / (1 + x / 100)) * 100); };
    var paint = function (to, animate) {
      cancelAnimationFrame(raf);
      var from = shown, t0 = performance.now(), dur = animate && !calm ? 900 : 0;
      (function f(t) { var p = dur ? Math.min(1, (t - t0) / dur) : 1, e = 1 - Math.pow(1 - p, 3); shown = from + (to - from) * e; out.textContent = Math.round(shown); if (p < 1) raf = requestAnimationFrame(f); })(t0);
      bar.style.height = (100 - to) + '%';
    };
    var set = function (animate) { var v = +r.value; inp.textContent = v + '%'; paint(pct(v), animate); };
    r.addEventListener('input', function () { set(false); });
    if (!io) return set(false);
    var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { o.disconnect(); set(true); } }, { threshold: 0.4 });
    o.observe(el);
  });
})();

/* =====================================================================
   Industries: one page, a selector shows one industry at a time.
   The address keeps #slug, so old links and shared links open the right one.
   ===================================================================== */
(function () {
  var bar = document.querySelector('[data-ind-tabs]'); if (!bar) return;
  var tabs = Array.prototype.slice.call(bar.querySelectorAll('[role=tab]'));
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
  var seen = false, cur = 0;
  var show = function (k, focus, scroll) {
    cur = k;
    tabs.forEach(function (t, j) { var on = j === k; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; panels[j].hidden = !on; panels[j].classList.toggle('show-in', false); });
    document.querySelectorAll('[data-for]').forEach(function (x) { x.hidden = x.getAttribute('data-for') !== tabs[k].getAttribute('aria-controls'); });
    var p = panels[k]; void p.offsetWidth; if (seen) p.classList.add('show-in');
    bar.scrollTo({ left: tabs[k].offsetLeft - bar.clientWidth / 2 + tabs[k].offsetWidth / 2, behavior: 'smooth' });
    if (focus) tabs[k].focus();
    if (scroll) bar.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  var fromHash = function (scroll) {
    var id = decodeURIComponent(location.hash.slice(1)), k = tabs.findIndex(function (t) { return t.getAttribute('aria-controls') === id; });
    show(k < 0 ? 0 : k, false, scroll && k >= 0);
  };
  tabs.forEach(function (t, k) {
    t.addEventListener('click', function (e) { e.preventDefault(); history.replaceState(null, '', '#' + t.getAttribute('aria-controls')); show(k); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? k + 1 : e.key === 'ArrowLeft' ? k - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (n === null) return; e.preventDefault(); n = (n + tabs.length) % tabs.length;
      history.replaceState(null, '', '#' + tabs[n].getAttribute('aria-controls')); show(n, true);
    });
  });
  window.addEventListener('hashchange', function () { fromHash(true); });
  fromHash(!!location.hash);
  var box = panels[0].parentNode;
  if (!('IntersectionObserver' in window)) { seen = true; panels[cur].classList.add('show-in'); return; }
  var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { seen = true; panels[cur].classList.add('show-in'); io.disconnect(); } }, { threshold: 0, rootMargin: '0px 0px -20% 0px' });
  io.observe(box);
})();

/* =====================================================================
   Service tools: tire cost per km, oil cost per year, support request.
   Pure arithmetic on what the visitor types; WhatsApp is opened, never sent.
   ===================================================================== */
(function () {
  var forms = document.querySelectorAll('[data-calc], [data-req]'); if (!forms.length) return;
  var lang = document.documentElement.lang || 'id';
  var fmt = function (v, d) { return isFinite(v) ? new Intl.NumberFormat(lang, { maximumFractionDigits: d || 0 }).format(v) : '–'; };
  var rp = function (v) { return isFinite(v) ? 'Rp ' + fmt(Math.round(v)) : '–'; };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Numbers glide to their new value
  var tween = function (el, to, show) {
    var from = +el.getAttribute('data-v') || 0; el.setAttribute('data-v', to);
    if (calm || !isFinite(to) || !isFinite(from)) { el.textContent = show(to); return; }
    cancelAnimationFrame(el._r); var t0 = performance.now();
    (function f(t) { var p = Math.min(1, (t - t0) / 600), e = 1 - Math.pow(1 - p, 3); el.textContent = show(from + (to - from) * e); if (p < 1) el._r = requestAnimationFrame(f); })(t0);
  };
  var waLink = function (f, lines) { return 'https://wa.me/' + f.getAttribute('data-wa') + '?text=' + encodeURIComponent(lines.join('\n')); };

  Array.prototype.forEach.call(forms, function (f) {
    // Inputs show thousands separators; only the digits count
    var v = function (k) { var i = f.querySelector('[data-k="' + k + '"]'); if (!i) return NaN; var d = i.value.replace(/[^\d]/g, ''); return d ? +d : NaN; };
    f.querySelectorAll('input[data-k]:not([type=range])').forEach(function (i) {
      i.addEventListener('input', function () {
        var d = i.value.replace(/[^\d]/g, ''), pos = i.value.length - i.selectionEnd;
        i.value = d ? fmt(+d) : ''; var c = Math.max(0, i.value.length - pos); i.setSelectionRange(c, c);
      });
    });
    var o = function (k) { return f.querySelector('[data-o="' + k + '"]'); };
    var bar = function (k, pct) { var b = f.querySelector('[data-bar="' + k + '"]'); if (b) b.style.width = Math.max(2, Math.min(100, pct)) + '%'; };
    var send = f.querySelector('[data-send]');
    var head = decodeURIComponent(f.getAttribute('data-msg') || '');
    var label = function (k) { var i = f.querySelector('[data-k="' + k + '"]'); return i ? i.closest('label').querySelector('span').firstChild.textContent.trim().replace(/\s*\((Rp|IDR)\)/, '') : k; };
    var cpk = function (x) { return 'Rp ' + fmt(x, x < 10 ? 2 : 0); };
    var setSave = function (diff, base) {
      var up = diff >= 0, el = o('sv'); el.parentNode.classList.toggle('neg', !up);
      tween(el, Math.abs(diff), rp);
      o('svp').textContent = isFinite(diff / base) && base > 0 ? (up ? '−' : '+') + fmt(Math.abs(diff / base) * 100, 1) + '% · ' + (up ? f.dataset.up : f.dataset.down) : '';
      var mini = f.querySelector('[data-mini]'); if (mini) { mini.textContent = rp(Math.abs(diff)); f.querySelector('[data-mini-p]').textContent = o('svp').textContent; mini.parentNode.classList.toggle('neg', !up); }
    };

    var run;
    if (f.getAttribute('data-calc') === 'tire') {
      run = function () {
        var unitSel = f.querySelector('[data-k="unit"]'), un = unitSel.options[unitSel.selectedIndex].getAttribute('data-l');
        f.querySelectorAll('[data-u]').forEach(function (s) { s.textContent = un; });
        var ca = (v('pa') + v('fa')) / v('la'), cb = (v('pb') + v('fb')) / v('lb');
        var k = v('pos') * v('n') * v('yr'), ya = ca * k, yb = cb * k;
        tween(o('ca'), ca, function (x) { return 'Rp ' + fmt(x, x < 10 ? 2 : 0); });
        tween(o('cb'), cb, function (x) { return 'Rp ' + fmt(x, x < 10 ? 2 : 0); });
        tween(o('ya'), ya, rp); tween(o('yb'), yb, rp);
        var m = Math.max(ya, yb); bar('a', ya / m * 100); bar('b', yb / m * 100);
        setSave(ya - yb, ya);
        send.href = waLink(f, [head,
          label('pa') + ': ' + rp(v('pa')) + ' / ' + rp(v('pb')),
          label('fa') + ': ' + rp(v('fa')) + ' / ' + rp(v('fb')),
          label('la') + ': ' + fmt(v('la')) + ' / ' + fmt(v('lb')) + ' ' + un,
          label('pos') + ': ' + fmt(v('pos')) + ', ' + label('n') + ': ' + fmt(v('n')) + ', ' + label('yr') + ': ' + fmt(v('yr')) + ' ' + un,
          o('ca').closest('.co').querySelector('span').textContent + ': ' + cpk(ca),
          o('cb').closest('.co').querySelector('span').textContent + ': ' + cpk(cb),
          '', window.CPHpub()]);
      };
    } else if (f.getAttribute('data-calc') === 'oil') {
      run = function () {
        var n = v('n'), hrs = v('hrs'), c1 = n * hrs / v('i1'), c2 = n * hrs / v('i2');
        var l1 = c1 * v('cap'), l2 = c2 * v('cap');
        var y1 = l1 * v('price') + c1 * v('svc'), y2 = l2 * v('price') + c2 * v('svc');
        tween(o('c1'), c1, function (x) { return fmt(x); }); tween(o('c2'), c2, function (x) { return fmt(x); });
        tween(o('l1'), l1, function (x) { return fmt(x) + ' L'; }); tween(o('l2'), l2, function (x) { return fmt(x) + ' L'; });
        tween(o('y1'), y1, rp); tween(o('y2'), y2, rp);
        var m = Math.max(y1, y2); bar('a', y1 / m * 100); bar('b', y2 / m * 100);
        setSave(y1 - y2, y1);
        send.href = waLink(f, [head,
          label('n') + ': ' + fmt(n) + ', ' + label('hrs') + ': ' + fmt(hrs),
          label('cap') + ': ' + fmt(v('cap')) + ' L, ' + label('price') + ': ' + rp(v('price')),
          label('i1') + ': ' + fmt(v('i1')) + ', ' + label('i2') + ': ' + fmt(v('i2')),
          o('y1').parentNode.querySelector('em').textContent + ': ' + rp(y1),
          o('y2').parentNode.querySelector('em').textContent + ': ' + rp(y2),
          '', window.CPHpub()]);
      };
    } else if (f.getAttribute('data-calc') === 'down') {
      // Cost of unplanned stops: value of one lost hour x hours per stop x stops a year
      run = function () {
        var per = v('val') * v('hrs'), y1 = per * v('n'), cut = v('cut') / 100, n2 = v('n') * (1 - cut), y2 = per * n2;
        tween(o('per'), per, rp); tween(o('n2'), n2, function (x) { return fmt(x, 1); });
        tween(o('y1'), y1, rp); tween(o('y2'), y2, rp);
        var m = Math.max(y1, y2); bar('a', y1 / m * 100); bar('b', y2 / m * 100);
        setSave(y1 - y2, y1);
        send.href = waLink(f, [head,
          label('val') + ': ' + rp(v('val')), label('hrs') + ': ' + fmt(v('hrs')), label('n') + ': ' + fmt(v('n')),
          label('cut') + ': ' + fmt(v('cut')) + '%', o('per').closest('.co').querySelector('span').textContent + ': ' + rp(per),
          '', window.CPHpub()]);
      };
    } else if (f.getAttribute('data-calc') === 'budget') {
      // Yearly tyre budget: tyres worn out a year = units x tyres x km / life
      run = function () {
        var t1 = v('n') * v('t') * v('km') / v('life'), t2 = t1 / (1 + v('up') / 100);
        var y1 = t1 * v('price'), y2 = t2 * v('price');
        tween(o('t1'), t1, function (x) { return fmt(x); }); tween(o('t2'), t2, function (x) { return fmt(x); });
        tween(o('y1'), y1, rp); tween(o('y2'), y2, rp);
        var m = Math.max(y1, y2); bar('a', y1 / m * 100); bar('b', y2 / m * 100);
        setSave(y1 - y2, y1);
        send.href = waLink(f, [head,
          label('n') + ': ' + fmt(v('n')) + ', ' + label('t') + ': ' + fmt(v('t')),
          label('km') + ': ' + fmt(v('km')) + ', ' + label('life') + ': ' + fmt(v('life')),
          label('price') + ': ' + rp(v('price')), label('up') + ': ' + fmt(v('up')) + '%',
          '', window.CPHpub()]);
      };
    } else if (f.querySelector('[data-unit]')) {
      // Fleet needs builder: units with quantities, what is needed, site
      var pre2 = f.querySelector('[data-preview]'), err2 = f.querySelector('[data-err]');
      f.addEventListener('input', function (e) { if (e.target.hasAttribute('data-qty')) { var c = e.target.closest('label').querySelector('[data-unit]'); c.checked = !!e.target.value.trim(); } });
      run = function () {
        var units = Array.prototype.filter.call(f.querySelectorAll('[data-unit]'), function (c) { return c.checked; }).map(function (c) { var q = c.closest('label').querySelector('[data-qty]').value.replace(/\D/g, ''); return '• ' + c.value + (q ? ' × ' + q : ''); });
        var needs = Array.prototype.filter.call(f.querySelectorAll('[data-need]'), function (c) { return c.checked; }).map(function (c) { return '• ' + c.value; });
        var r = function (k) { var i = f.querySelector('[data-r="' + k + '"]'); return i ? i.value.trim() : ''; };
        var lines = [f.getAttribute('data-head')];
        if (units.length) lines.push('', f.getAttribute('data-l-units') + ':');
        lines = lines.concat(units);
        if (needs.length) lines.push('', f.getAttribute('data-l-need') + ':');
        lines = lines.concat(needs);
        lines.push('', f.getAttribute('data-l-site') + ': ' + r('site'));
        if (r('company')) lines.push(f.getAttribute('data-l-company') + ': ' + r('company'));
        if (r('notes')) lines.push('', r('notes'));
        lines.push('', f.getAttribute('data-page'));
        var ok = units.length + needs.length > 0;
        pre2.textContent = lines.join('\n'); err2.hidden = ok;
        send.classList.toggle('is-off', !ok); send.href = ok ? waLink(f, lines) : '#';
      };
      send.addEventListener('click', function (e) { if (send.classList.contains('is-off')) { e.preventDefault(); err2.hidden = false; } });
    } else {
      var pre = f.querySelector('[data-preview]'), err = f.querySelector('[data-err]');
      run = function () {
        var picked = Array.prototype.filter.call(f.querySelectorAll('input[type=checkbox]'), function (c) { return c.checked; }).map(function (c) { return '• ' + c.value; });
        var r = function (k) { var i = f.querySelector('[data-r="' + k + '"]'); return i ? i.value.trim() : ''; };
        var lines = [f.getAttribute('data-head')].concat(picked);
        lines.push('', f.getAttribute('data-l-site') + ': ' + r('site'));
        if (r('units')) lines.push(f.getAttribute('data-l-units') + ': ' + r('units'));
        if (r('company')) lines.push(f.getAttribute('data-l-company') + ': ' + r('company'));
        if (r('notes')) lines.push('', r('notes'));
        lines.push('', f.getAttribute('data-page'));
        pre.textContent = lines.join('\n');
        err.hidden = picked.length > 0;
        send.classList.toggle('is-off', !picked.length);
        send.href = picked.length ? waLink(f, lines) : '#';
      };
      send.addEventListener('click', function (e) { if (send.classList.contains('is-off')) { e.preventDefault(); err.hidden = false; } });
    }
    var jump = f.querySelector('[data-jump]');
    if (jump) jump.addEventListener('click', function (e) { e.preventDefault(); f.querySelector('.calc-out').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    var ro = function () { f.querySelectorAll('[data-ro]').forEach(function (x) { var i = f.querySelector('[data-k="' + x.getAttribute('data-ro') + '"]'); x.textContent = i.value + '%'; i.style.setProperty('--p', (i.value / i.max * 100) + '%'); }); };
    ro(); f.addEventListener('input', ro);
    f.addEventListener('input', run); f.addEventListener('change', run);
    // First run when the tool scrolls into view, so the numbers visibly count up
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); run(); } }, { threshold: 0.2 });
      io.observe(f);
      if (!f.hasAttribute('data-calc')) run();
    } else run();
  });
})();

/* Home products: a tab per category */
(function () {
  var bar = document.querySelector('[data-ptabs]'); if (!bar) return;
  var tabs = Array.prototype.slice.call(bar.querySelectorAll('[role=tab]'));
  var show = function (k, focus) {
    tabs.forEach(function (t, j) { var on = j === k, p = document.getElementById(t.getAttribute('aria-controls')); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; p.hidden = !on; if (on) { p.classList.remove('in'); void p.offsetWidth; p.classList.add('in'); } });
    if (focus) tabs[k].focus();
  };
  tabs.forEach(function (t, k) {
    t.addEventListener('click', function () { show(k); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? k + 1 : e.key === 'ArrowLeft' ? k - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (n === null) return; e.preventDefault(); show((n + tabs.length) % tabs.length, true);
    });
  });
  tabs.forEach(function (t, j) { if (j) document.getElementById(t.getAttribute('aria-controls')).hidden = true; });
})();

/* Mining lubrication map: hotspots act as tabs */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('[data-lmap]'), function (m) {
    var tabs = Array.prototype.slice.call(m.querySelectorAll('[role=tab]'));
    var show = function (k, focus) {
      tabs.forEach(function (t, j) { var on = j === k, p = document.getElementById(t.getAttribute('aria-controls')); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; p.hidden = !on; if (on) { p.classList.remove('in'); void p.offsetWidth; p.classList.add('in'); } });
      if (focus) tabs[k].focus();
    };
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { show(k); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? k + 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? k - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
        if (n === null) return; e.preventDefault(); show((n + tabs.length) % tabs.length, true);
      });
    });
    show(0);
  });
})();

/* =====================================================================
   Service proof cards: bars grow and figures count up once in view.
   The final numbers are already in the HTML; this only animates them.
   ===================================================================== */
(function () {
  var cards = document.querySelectorAll('[data-pf]'); if (!cards.length) return;
  var lang = document.documentElement.lang || 'id';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fmt = function (v, d) { return new Intl.NumberFormat(lang, { minimumFractionDigits: d, maximumFractionDigits: d }).format(v); };
  var run = function (card) {
    card.classList.add('pf-in');
    if (calm) return;
    card.querySelectorAll('[data-num]').forEach(function (el) {
      var to = +el.getAttribute('data-num'), d = +el.getAttribute('data-dec') || 0, t0 = performance.now(), dur = 1600;
      (function f(t) { var p = Math.max(0, Math.min(1, (t - t0) / dur)), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(to * e, d); if (p < 1) requestAnimationFrame(f); })(t0);
    });
  };
  if (!('IntersectionObserver' in window)) { cards.forEach(run); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }); }, { threshold: 0.3 });
  cards.forEach(function (c) { io.observe(c); });
})();

/* Knowledge decoder: tap a part of the code to read what it means (arrow keys move between parts). */
(function () {
  document.querySelectorAll('[data-kd]').forEach(function (box) {
    var tabs = [].slice.call(box.querySelectorAll('[data-kd-i]'));
    var panes = [].slice.call(box.querySelectorAll('[data-kd-p]'));
    var show = function (i, focus) {
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
      panes.forEach(function (p, k) { p.hidden = k !== i; });
      if (focus) tabs[i].focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); show((i + 1) % tabs.length, true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); show((i - 1 + tabs.length) % tabs.length, true); }
      });
    });
    show(0);
  });
})();

/* Homepage: one warehouse photo per city. The bar above a city runs 6 s, then the next city follows; one button pauses all movement. */
(function () {
  var box = document.querySelector('[data-hm-hero]'); if (!box) return;
  var pics = [].slice.call(box.querySelectorAll('.hm-ph > div')), btns = [].slice.call(box.querySelectorAll('.hm-ct button')), pause = box.querySelector('[data-hm-pause]'), page = box.closest('[data-hm]');
  function fill(x) { var t = x.querySelector('template'); if (t) { x.appendChild(t.content.cloneNode(true)); t.remove(); } }
  function show(i) { fill(pics[i]); pics.forEach(function (x, k) { x.classList.toggle('on', k === i); }); btns.forEach(function (b, k) { b.classList.remove('on'); b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); }); void btns[i].offsetWidth; btns[i].classList.add('on'); }
  btns.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); b.addEventListener('animationend', function () { show((i + 1) % btns.length); }); });
  function rest() { pics.forEach(fill); } if (document.readyState === 'complete') rest(); else window.addEventListener('load', rest);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  pause.hidden = false; page.classList.add('is-on');
  pause.addEventListener('click', function () { var still = page.classList.toggle('is-still'); pause.textContent = pause.getAttribute(still ? 'data-play' : 'data-stop'); });
})();
