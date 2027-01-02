// Functional browser tests for the CPH site.
const { test, expect } = require('@playwright/test');
const { WA, LANGS, TEMPLATES, watchErrors } = require('./helpers');

test.describe('rendering', () => {
  for (const lang of LANGS) {
    test(`home renders in ${lang} without console errors`, async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`${lang}/`);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('.hm-hero h1')).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('lang', lang === 'zh-cn' ? 'zh-Hans' : lang);
      await page.waitForLoadState('networkidle');
      expect(errors).toEqual([]);
    });
  }

  test('every template loads with one h1 and no console errors', async ({ page }) => {
    for (const p of TEMPLATES) {
      const errors = watchErrors(page);
      const res = await page.goto(`en/${p}`);
      expect(res.status(), p).toBe(200);
      await expect(page.locator('h1'), p).toHaveCount(1);
      await page.waitForLoadState('networkidle');
      expect(errors, p).toEqual([]);
    }
  });

  test('assets and links use the base path', async ({ page, baseURL }) => {
    const base = new URL(baseURL).pathname;
    await page.goto('en/');
    const bad = await page.evaluate((b) => [...document.querySelectorAll('link[href], script[src], img[src], a[href]')]
      .map((e) => e.getAttribute('href') || e.getAttribute('src'))
      .filter((u) => u.startsWith('/') && !u.startsWith(b)), base);
    expect(bad).toEqual([]);
  });

  test('images load on the main templates', async ({ page }) => {
    for (const p of ['', 'about/network/', 'about/customers/', 'industries/', 'products/grease/mobilgrease-xhp/']) {
      await page.goto(`en/${p}`);
      await page.evaluate(() => { for (const i of document.images) i.loading = 'eager'; });
      await page.waitForLoadState('networkidle');
      const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
      expect(broken, p).toEqual([]);
    }
  });

  test('Phase 2 tools are not published', async ({ page }) => {
    const res = await page.goto('en/tools/advisor/');
    expect(res.status()).toBe(404);
    await page.goto('en/');
    expect(await page.locator('a[href*="/tools/"]').count()).toBe(0);
  });

  test('no Ternate branch is listed', async ({ page }) => {
    await page.goto('en/about/network/');
    await expect(page.locator('.fac article')).toHaveCount(5);
    expect(await page.locator('.fac').innerText()).not.toMatch(/Ternate/);
  });
});

test.describe('homepage and header', () => {
  test('home: a city changes the photo, the bar moves on by itself, one button pauses all', async ({ page, browser, baseURL }) => {
    await page.goto('id/'); const on = page.locator('.hm-ct [aria-pressed=true]'); await expect(on).toContainText('Makassar'); await expect(page.locator('.hm-lead')).toContainText('30.300');
    await page.locator('.hm-ct button').nth(4).click(); await expect(on).toContainText('Palu'); await expect(page.locator('.hm-ph .on img')).toHaveAttribute('src', /palu/);
    await expect(on).toContainText('Makassar', { timeout: 9000 }); await page.click('[data-hm-pause]'); await expect(page.locator('[data-hm-pause]')).toHaveText('Putar');
    expect(await page.evaluate(() => document.querySelector('.hm').getAnimations({ subtree: true }).filter((a) => a.playState === 'running' && !(a instanceof CSSTransition)).length)).toBe(0);
    const c = await browser.newContext({ baseURL, reducedMotion: 'reduce' }); const p = await c.newPage(); await p.goto('id/'); await expect(p.locator('[data-hm-pause]')).toBeHidden(); await p.locator('.hm-ct button').nth(1).click(); await expect(p.locator('.hm-ph .on img')).toHaveAttribute('src', /kendari/); await c.close();
  });
  test('home: every tile opens an existing page', async ({ page }) => {
    await page.goto('en/'); const hrefs = await page.locator('.hm-tl, .hm-cat').evaluateAll((e) => e.map((x) => x.getAttribute('href'))); expect(hrefs.length).toBe(12); expect(new Set(hrefs).size).toBe(12);
    for (const x of hrefs) expect((await page.request.get(x)).status(), x).toBe(200);
  });
  test('the header is white and the band under it is dark', async ({ page }) => {
    for (const p of ['', 'about/', 'products/tires/', 'products/tires/ms405/', 'products/batteries/145g51/', 'machines/wheel-loader/', 'resources/tyres/', 'resources/photo-credits/', 'about/retail/battery-guide/', 'whats-new/', 'contact/']) {
      await page.goto(`id/${p}`);
      const [hdr, band] = await page.evaluate(() => { const c = (e) => { while (e) { const b = getComputedStyle(e).backgroundColor; if (!/, 0\)$/.test(b)) return b; e = e.parentElement; } return ''; }; const h = document.querySelector('.hdr'); return [getComputedStyle(h).backgroundColor, c(document.elementFromPoint(8, h.getBoundingClientRect().bottom + 8))]; });
      expect(hdr, p).toBe('rgb(255, 255, 255)'); expect(Math.max(...band.match(/\d+/g).slice(0, 3).map(Number)), `${p} ${band}`).toBeLessThan(70);
    }
  });
  test('words sent before the search is ready are kept', async ({ page }) => { await page.goto('id/machines/?q=29.5r25'); await expect(page.locator('a[data-hit]:visible').first()).toContainText('29.5R25'); });
  test('service figures never count below zero', async ({ page }) => {
    await page.addInitScript(() => { const r = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (f) => r((t) => f(t - 400)); window.__low = 0; setInterval(() => document.querySelectorAll('[data-num]').forEach((e) => { if (/^[-\u2212]/.test(e.textContent.trim())) window.__low++; }), 5); });
    await page.goto('id/services/tires/'); const n = page.locator('[data-pf]').first(); if (await n.count()) await n.evaluate((e) => e.scrollIntoView()); await page.waitForTimeout(900); expect(await page.evaluate(() => window.__low)).toBe(0);
  });
});

test.describe('compact pages', () => {
  test('home: logos and awards move by themselves, stop on hover, stand still under reduced motion', async ({ page, browser, baseURL }) => {
    await page.goto('id/');
    for (const q of ['.hm-cust .marquee-row', '.hm-aw .tr-row']) {
      const el = page.locator(q).first(); await el.locator('..').scrollIntoViewIfNeeded(); const x = () => el.evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).e);
      const a = await x(); await page.waitForTimeout(400); expect(await x(), q).not.toBe(a);
      await el.locator('..').hover(); expect(await el.evaluate((e) => getComputedStyle(e).animationPlayState), q).toBe('paused');
    }
    const c = await browser.newContext({ baseURL, reducedMotion: 'reduce' }); const p = await c.newPage(); await p.goto('id/');
    expect(await p.locator('.hm .marquee-row, .hm .tr-row').evaluateAll((e) => e.filter((x) => x.getAnimations().length).length)).toBe(0); await c.close();
  });

  test('network: city buttons, pins and links change one panel, and it fits a laptop screen', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 800 }); await page.goto('en/about/network/');
    const shown = page.locator('.nx-p:visible'); await expect(shown).toHaveCount(1); await expect(shown).toContainText('Makassar');
    expect(await page.locator('.nx-tabs').evaluate((e) => e.getBoundingClientRect().bottom)).toBeLessThanOrEqual(800);
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (const k of ['kendari', 'palu', 'morowali', 'jakarta']) { await page.click(`.nx-tabs [data-branch=${k}]`); await expect(shown).toHaveCount(1); await expect(shown).toHaveAttribute('id', `fac-${k}`); expect(Math.abs(await page.evaluate(() => document.documentElement.scrollHeight) - h), k).toBeLessThan(90); }
    await page.click('.nx-tabs [data-branch=makassar]'); await page.waitForTimeout(900);
    await page.locator('[data-pin=morowali]').press('Enter'); await expect(shown).toHaveAttribute('id', 'fac-morowali');
    expect(await shown.locator('a[data-wa]').getAttribute('href')).toContain('Morowali');
    await page.goto('en/about/network/#fac-palu'); await expect(shown).toHaveAttribute('id', 'fac-palu');
  });

  test('services: a row shows its working; three buttons each open one block', async ({ page }) => {
    await page.goto('en/services/'); await expect(page.locator('.sx tbody tr')).toHaveCount(6); await expect(page.locator('.sx')).toContainText('not a measured result');
    await page.click('[data-case=plant-study] button'); await expect(page.locator('.sx-d:visible')).toHaveCount(1); await expect(page.locator('.sx-d:visible')).toContainText(/electric arc/i);
    await expect(page.locator('.mr-p:visible')).toHaveCount(0);
    for (const id of ['act', 'pub', 'calc']) { await page.click(`[aria-controls=${id}]`); await expect(page.locator('.mr-p:visible')).toHaveCount(1); await expect(page.locator(`#${id}`)).toBeVisible(); }
    await page.goto('en/services/#pub'); await expect(page.locator('#pub')).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 }); await page.goto('en/services/'); await expect(page.locator('.sx-d:visible')).toHaveCount(0);
    await page.click('[data-case=field-support] button'); await expect(page.locator('[data-case=field-support] + .sx-in .sx-d')).toBeVisible();
    await page.click('[data-case=field-support] button'); await expect(page.locator('.sx-d:visible')).toHaveCount(0);
  });
});

test.describe('navigation', () => {
  test('desktop mega menu opens on hover and closes with Escape', async ({ page }) => {
    await page.goto('en/');
    const mega = page.locator('#mega-products');
    await expect(mega).toBeHidden();
    await page.locator('[data-mega]:has(#mega-products)').hover();
    await expect(mega).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(mega).toBeHidden();
  });

  test('mobile menu opens, expands a section and closes with Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('en/');
    const sheet = page.locator('#sheet');
    await expect(sheet).toBeHidden();
    await page.locator('[data-burger]').click();
    await expect(sheet).toBeVisible();
    await sheet.locator('[aria-controls="sub-industries"]').click();
    await expect(sheet.locator('#sub-industries a').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(sheet).toBeHidden();
  });

  test('five short menus and the news link, one language button, and the header fits', async ({ page }) => {
    const HEADS = ['Tentang CPH', 'Produk', 'Industri', 'Layanan', 'Toko & Bengkel'];
    for (const lang of ['id', 'en', 'zh-cn']) for (const width of [1240, 1366, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 }); await page.goto(`${lang}/about/workshop/`);
      const r = await page.evaluate(() => { const q = (x) => document.querySelector(x).getBoundingClientRect(); return { hit: [...document.querySelectorAll('.nav-link')].filter((e, i, a) => i && e.getBoundingClientRect().left < a[i - 1].getBoundingClientRect().right).length, logo: q('.hdr .logo').right, l: q('.nav-list').left, r: q('.nav-list').right, act: q('.hdr-act').left, end: q('.hdr-act').right, w: q('.hdr-in').right }; });
      expect(r.hit, `${lang} ${width}`).toBe(0); expect(r.logo, `${lang} ${width}`).toBeLessThanOrEqual(r.l); expect(r.r, `${lang} ${width}`).toBeLessThanOrEqual(r.act); expect(r.end, `${lang} ${width}`).toBeLessThanOrEqual(r.w + 1);
    }
    await page.goto('id/about/workshop/');
    expect((await page.locator('.nav-link').allInnerTexts()).map((x) => x.trim())).toEqual([...HEADS, 'Kabar terbaru']);
    await expect(page.locator('.nav-link[aria-current]')).toHaveText('Toko & Bengkel');
    for (const n of await page.locator('.mega').evaluateAll((l) => l.map((m) => m.querySelectorAll('a').length))) expect(n).toBeLessThanOrEqual(7);
    // The heading opens the page, so no list repeats it (Roland, 2026-12-31); About is a plain link.
    expect(await page.locator('.mega').evaluateAll((l) => l.map((m) => [...m.querySelectorAll('a')].map((a) => a.textContent.trim())))).toEqual([['Pilih menurut kebutuhan', 'Cari per unit'], ['Tambang, konstruksi dan alat berat', 'Smelter, pabrik dan pembangkit', 'Transportasi, pelabuhan dan perkebunan'], ['Manajemen ban dan biaya per km', 'Program pelumasan terpadu', 'Inspeksi, studi pabrik dan pelatihan'], ['Semua produk toko', 'Cari per mobil', 'Bengkel Mahaputra']]);
    for (const [i, re] of [[0, /id\/about\/$/], [1, /id\/products\/$/], [2, /id\/industries\/$/], [3, /id\/services\/$/], [5, /id\/whats-new\/$/]]) { await page.goto('id/contact/'); await page.locator('.nav-link').nth(i).click(); await expect(page).toHaveURL(re); }
    // What left the menu stays one click away on the page itself.
    for (const [p, list] of [['about/', ['about/network/', 'about/customers/', 'about/awards/']], ['products/', ['products/tires/', 'products/lubricants/', 'products/grease/', 'products/batteries/']], ['about/workshop/', ['about/workshop/locations/', 'about/workshop/booking/']]]) { await page.goto(`id/${p}`); for (const x of list) expect(await page.locator(`main a[href*="/id/${x}"]`).count(), x).toBeGreaterThan(0); }
    // The last drop-down stays on screen; every menu link opens.
    await page.setViewportSize({ width: 1240, height: 900 }); await page.locator('.nav-item[data-mega]').last().hover(); await expect(page.locator('#mega-partners')).toBeVisible();
    // Really on screen, not only "visible" to the browser: the last link is what a pointer would hit.
    await expect.poll(() => page.locator('#mega-partners a').last().evaluate((x) => { const r = x.getBoundingClientRect(); return x.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); })).toBe(true);
    expect(await page.locator('#mega-partners').evaluate((e) => e.getBoundingClientRect().right)).toBeLessThanOrEqual(1240);
    for (const href of await page.locator('.mega a').evaluateAll((l) => l.map((a) => a.href.split('#')[0]))) expect((await page.request.get(href)).status(), href).toBe(200);
    await page.setViewportSize({ width: 390, height: 700 }); await page.locator('[data-burger]').click();
    expect((await page.locator('.sheet-list > li').allInnerTexts()).map((x) => x.trim())).toEqual(['Beranda', ...HEADS, 'Kabar terbaru']);
    await page.locator('.sheet a[href$="/whats-new/"]').click(); await expect(page).toHaveURL(/id\/whats-new\/$/); await page.locator('[data-burger]').click(); await expect(page.locator('.sheet-list > li.cur')).toHaveText(['Kabar terbaru']); await page.goto('id/'); await page.locator('[data-burger]').click();
    // One section open at a time; the workshop link and a heading open their pages.
    await page.locator('[aria-controls="sub-services"]').click(); await page.locator('[aria-controls="sub-partners"]').click();
    await expect(page.locator('.sheet-sub:visible')).toHaveCount(1);
    await page.locator('.sheet a[href$="/about/workshop/"]').click();
    await expect(page).toHaveURL(/about\/workshop\/$/); await expect(page.locator('#sheet')).toBeHidden();
    await page.locator('[data-burger]').click(); await page.locator('.sheet-row > a').first().click(); await expect(page).toHaveURL(/id\/products\/$/);
  });

  test('the language button lists three languages, switches, and closes with Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 }); await page.goto('id/products/tires/?brand=maxam');
    const m = page.locator('[data-lang-m]'); await expect(m.locator('.lang')).toBeHidden();
    await m.locator('summary').click(); await expect(m.locator('.lang a')).toHaveCount(3); await expect(m.locator('.lang')).toBeInViewport();
    await page.keyboard.press('Escape'); await expect(m.locator('.lang')).toBeHidden();
    await m.locator('summary').click(); await m.locator('a[hreflang="en"]').click(); await expect(page).toHaveURL(/\/en\/products\/tires\/\?brand=maxam/);
  });

  test('products show on the first phone screen, and folded detail opens from its link', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const p of ['products/tires/', 'products/lubricants/', 'about/retail/dunlop-falken/']) {
      await page.goto(`id/${p}`);
      expect(await page.locator('.pc').evaluateAll((l) => l.filter((x) => x.offsetHeight && x.getBoundingClientRect().bottom < innerHeight).length), p).toBeGreaterThanOrEqual(3);
    }
    await page.goto('id/services/tires/#tool'); await expect(page.locator('#tool .calc')).toBeVisible();
    await page.goto('id/services/tires/#cost-analysis'); await expect(page.locator('#cost-analysis')).toBeVisible();
    await page.goto('id/industries/mining-construction/'); await expect(page.locator('#tool .calc')).toBeHidden(); await page.locator('[aria-controls="tool"]').click(); await expect(page.locator('#tool .calc')).toBeVisible();
  });

  test('mobile menu on a shop page does not open the catalogue viewer; thumbnails still do', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('id/about/retail/dunlop-falken/reading-a-tyre/');
    const sheet = page.locator('#sheet');
    await page.locator('[data-burger]').click();
    await expect(sheet).toBeVisible();
    await sheet.locator('[aria-controls="sub-products"]').click();
    await expect(page.locator('dialog.sv[open]')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(sheet).toBeHidden();
    // The catalogue thumbnails still open the viewer.
    await page.goto('id/about/retail/dunlop-falken/sp-sport-lm705/');
    await page.locator('[aria-controls="pn-sheet"]').click(); const thumb = page.locator('#pn-sheet a[data-zoom]').first();
    await thumb.scrollIntoViewIfNeeded();
    await thumb.click();
    await expect(page.locator('dialog.sv[open] img')).toHaveAttribute('src', /\.webp/);
  });

  test('keyboard: skip link is the first stop and moves focus to main', async ({ page }) => {
    await page.goto('en/');
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.activeElement.className)).toContain('skip');
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => document.activeElement.id)).toBe('main');
  });

  test('language switch keeps the page and its filters', async ({ page }) => {
    await page.goto('en/products/tires/?brand=maxam');
    await expect(page.locator('[data-cat-count]')).toHaveText(/\b7\b/);
    await page.locator('[data-lang-m] summary').click(); await page.locator('.hdr .lang a[hreflang="id"]').click();
    await expect(page).toHaveURL(/\/id\/products\/tires\/\?brand=maxam/);
    await expect(page.locator('[data-cat-count]')).toHaveText(/\b7\b/);
  });
});

test('English pages say tire, never tyre, and no internal notes are shown', async ({ page }) => {
  for (const p of ['', 'products/', 'resources/', 'resources/tyres/', 'about/retail/', 'about/retail/dunlop-falken/', 'about/retail/dunlop-falken/reading-a-tyre/', 'about/retail/find-by-car/', 'about/retail/michelin/', 'about/workshop/']) {
    await page.goto(`en/${p}`);
    const text = (await page.locator('body').innerText()).replace(/(MRF|Bridgestone) Tyres?/gi, '');
    expect(text.match(/.{0,30}\btyres?\b.{0,30}/i), p).toBeNull(); expect(text, p).not.toMatch(/to confirm\b/i);
  }
});

test.describe('catalogue', () => {
  test('long lists open short, show all on request, and search covers everything', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('en/products/tires/');
    const cards = page.locator('.pc[data-f]'); const shown = page.locator('.pc[data-f]:visible'); const total = await cards.count();
    await expect(shown).toHaveCount(8);
    // A product outside the first rows is still found.
    const far = cards.filter({ hasText: 'MS405' }).first(); await expect(far).toBeHidden();
    await page.locator('[data-q]').fill('MS405'); await expect(far).toBeVisible();
    await page.locator('[data-q]').fill(''); await expect(shown).toHaveCount(8);
    await page.locator('[data-show-all]').click(); await expect(shown).toHaveCount(total);
    await expect(page.locator('[data-show-all]')).toBeHidden();
  });

  test('brand filter, search, empty state and clear', async ({ page }) => {
    await page.goto('en/products/tires/');
    const count = page.locator('[data-cat-count]');
    await expect(count).toHaveText('');
    await page.locator('input[name="brand"][value="maxam"]').check({ force: true });
    await expect(count).toHaveText(/\b7\b/);
    await expect(page).toHaveURL(/brand=maxam/);
    await page.locator('[data-q]').fill('ms4');
    await expect(count).toHaveText(/\b1\b/);
    await page.locator('[data-q]').fill('zzzz-no-such-model');
    await expect(page.locator('[data-empty]')).toBeVisible();
    await expect(page.locator('[data-empty] a[href*="wa.me"]')).toBeVisible();
    await page.locator('[data-empty] [data-clear]').click();
    await expect(count).toHaveText('');
  });

  test('industry filter from the URL on the all-products page', async ({ page }) => {
    await page.goto('en/products/?industry=mining');
    const cards = page.locator('.pc[data-f]:visible');
    expect(await cards.count()).toBeGreaterThan(5);
    expect(await cards.evaluateAll((els) => els.every((e) => JSON.parse(e.dataset.f).industry.includes('mining')))).toBe(true);
  });

  test('phone: the Filter button opens the lists, and a choice narrows the grid', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('en/products/lubricants/');
    const b = page.locator('[data-px-f]'); const lists = page.locator('#px-picks select');
    await expect(lists.first()).toBeHidden(); await b.click();
    await expect(b).toHaveAttribute('aria-expanded', 'true'); await expect(lists.first()).toBeVisible();
    const all = await page.locator('.pc[data-f]').count(); await lists.first().selectOption({ index: 1 });
    await expect(page.locator('[data-cat-count]')).toHaveText(/\d/); expect(await page.locator('.pc[data-f]:not([hidden])').count()).toBeLessThan(all);
  });

  test('every product detail route returns 200 in all languages', async ({ request }) => {
    const products = require('../data/products.json').filter((p) => p.publish === 'live');
    for (const lang of LANGS) for (const p of products) {
      const r = await request.get(`${lang}/products/${p.category}/${p.slug}/`);
      expect(r.status(), `${lang} ${p.id}`).toBe(200);
    }
  });
});

test.describe('WhatsApp', () => {
  test('every WhatsApp link uses the official number and a decodable message', async ({ page }) => {
    for (const p of ['', 'products/tires/ms405/', 'industries/', 'services/tires/', 'about/network/']) {
      await page.goto(`en/${p}`);
      const hrefs = await page.locator('a[href*="wa.me"]').evaluateAll((a) => a.map((x) => x.href));
      expect(hrefs.length, p).toBeGreaterThan(0);
      for (const h of hrefs) {
        const u = new URL(h);
        expect(u.pathname).toBe(`/${WA}`);
        expect(decodeURIComponent(u.searchParams.get('text') || '').length).toBeGreaterThan(5);
      }
    }
  });

  test('workshop page: each branch has its own WhatsApp and the planner opens the chosen branch', async ({ page }) => {
    await page.goto('id/about/workshop/booking/');
    const nums = await page.locator('.ws-loc a[href*="wa.me"]').evaluateAll((a) => a.map((x) => new URL(x.href).pathname));
    expect(nums.length).toBe(5);
    expect(new Set(nums).size).toBe(5);
    await page.evaluate(() => { window.open = (u) => { window.__u = u; }; });
    await page.locator('[data-ws-plan] button[type=submit]').click();
    await expect(page.locator('#ws-err')).toBeVisible();
    await page.locator('[data-ws-plan] input[name=svc]').first().check({ force: true });
    await page.locator('#ws-bandara label').click();
    await expect(page.locator('[data-ws-plan] [data-preview]')).toContainText('Mahaputra Bandara'); await expect(page.locator('#ws-bandara a[href^="tel:"]')).toBeVisible();
    await page.locator('[data-ws-plan] button[type=submit]').click();
    const u = new URL(await page.evaluate(() => window.__u));
    expect(u.pathname).toBe('/6281524422887');
    expect(u.searchParams.get('text')).toContain('Mahaputra Bandara');
  });

  test('workshop: about, locations and booking are three pages with their own content', async ({ page }) => {
    for (const lang of ['id', 'en', 'zh-cn']) {
      await page.goto(`${lang}/about/workshop/`);
      expect(await page.locator('.bw-svc li').count()).toBeGreaterThanOrEqual(18); await expect(page.locator('.bw-svc li').last()).toBeVisible();
      await expect(page.locator('.bw-story ol li')).toHaveCount(5); await expect(page.locator('.bw-why li')).toHaveCount(6); await expect(page.locator('[data-ws-plan]')).toHaveCount(0);
      await page.goto(`${lang}/about/workshop/locations/`); await expect(page.locator('.bw-loc')).toHaveCount(5);
      const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText()); expect(ld.filter((x) => x['@type'] === 'AutoRepair').length).toBe(5); expect(ld.filter((x) => x['@type'] === 'BreadcrumbList').length).toBe(1);
    }
    await page.goto('id/about/workshop/locations/'); await page.locator('#ws-hertasning a[href*="?ws="]').click();
    await expect(page.locator('[data-ws-plan] [data-preview]')).toContainText('Mahaputra Hertasning');
    await page.goto('id/about/workshop/'); await page.locator('.bw-svc a[href*="svc=2"]').click();
    await expect(page.locator('[data-ws-plan] [data-preview]')).toContainText('Ganti oli');
  });

  test('no 3D tires: the stages have none and the old page forwards to the tire guide', async ({ page }) => {
    for (const g of ['mining-construction', 'transport-plantation']) { await page.goto(`id/industries/${g}/`); await expect(page.locator('.stage [data-turn]')).toHaveCount(0); }
    await page.goto('id/resources/inside-the-tire/'); await expect(page).toHaveURL(/resources\/tyres\//);
  });

  test('product message carries brand, model and page URL in the page language', async ({ page }) => {
    await page.goto('id/products/tires/ms405/');
    const href = await page.locator('.pd-info a[href*="wa.me"]').first().getAttribute('href');
    const msg = new URL(href).searchParams.get('text');
    expect(msg.toLowerCase()).toContain('maxam ms405');
    expect(msg).toContain('/id/products/tires/ms405/');
  });

  test('contact message builder requires a need and opens WhatsApp', async ({ page }) => {
    await page.goto('en/contact/');
    await page.locator('[data-msg-builder] button[type=submit]').click();
    await expect(page.locator('#m-need-e')).toBeVisible();
    await page.locator('#m-need').fill('12 tires 11.00-20 for dump trucks');
    await page.locator('[name=prod]').first().check({ force: true }); await page.locator('[name=use]').first().check({ force: true });
    await expect(page.locator('[data-preview]')).toContainText('Product: Tires'); await expect(page.locator('[data-preview]')).toContainText('Used in: Mine');
    await page.locator('.ko-m summary').click(); await page.locator('#m-co').fill('PT Test');
    // wa.me is not reached in tests: capture the URL the builder opens.
    await page.evaluate(() => { window.open = (u) => { window.__opened = u; }; });
    await page.locator('[data-msg-builder] button[type=submit]').click();
    const u = await page.evaluate(() => window.__opened);
    expect(u).toContain(WA);
    expect(decodeURIComponent(u)).toContain('12 tires 11.00-20'); expect(decodeURIComponent(u)).toContain('Company: PT Test');
  });
});

test.describe('integrity', () => {
  test('no broken internal links (English pages)', async ({ page, request, baseURL }) => {
    const seen = new Set();
    for (const p of TEMPLATES) {
      await page.goto(`en/${p}`);
      const links = await page.locator('a[href]').evaluateAll((a) => a.map((x) => x.href));
      for (const l of links) { const u = new URL(l); if (u.origin === new URL(baseURL).origin && !u.hash) seen.add(u.origin + u.pathname); }
    }
    for (const l of seen) { const r = await request.get(l); expect(r.status(), l).toBe(200); }
  });

  for (const w of [1920, 1440, 1280, 768, 390, 360]) {
    test(`no horizontal overflow at ${w}px`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 });
      for (const p of TEMPLATES) {
        await page.goto(`en/${p}`);
        const ow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(ow, `${p} at ${w}`).toBeLessThanOrEqual(1);
      }
    });
  }

  test('reduced motion: content is visible without animation', async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', baseURL });
    const page = await ctx.newPage();
    await page.goto('en/about/');
    const hidden = await page.locator('.rv').evaluateAll((els) => els.filter((e) => getComputedStyle(e).opacity !== '1').length);
    expect(hidden).toBe(0);
    await ctx.close();
  });
});

test.describe('shop guides: batteries and parts', () => {
  test('finder shows battery and Aspira parts for a car', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('en/about/retail/find-by-car/?car=Toyota%7CNew%20Avanza');
    await expect(page.locator('[data-fk="bat"]')).toContainText(/\d/);
    await page.click('[data-fk="bat"]');
    await expect(page.locator('.fd-bats li').first()).toBeVisible();
    await expect(page.locator('.fd-bats').first()).toContainText('NS40');
    await page.click('[data-fk="parts"]');
    await expect(page.locator('.fd-parts summary')).toContainText('Aspira');
    await expect(page.locator('#fk-p-bat')).toBeHidden();
    const wa = await page.locator('.fd-res-foot a[data-wa]').getAttribute('href');
    expect(decodeURIComponent(wa)).toContain('Battery:');
    expect(errors).toEqual([]);
  });

  test('battery explorer, code decoder and vehicle filter work', async ({ page }) => {
    await page.goto('en/about/retail/gs-astra/premium/');
    await page.locator('[data-bx-k]', { hasText: /^95E41R$/ }).click();
    await expect(page.locator('.bx-p:not([hidden]) .bx-name')).toContainText('95E41R');
    await expect(page.locator('.bx-box')).toHaveAttribute('data-side', 'R');
    await page.goto('en/about/retail/battery-guide/');
    await page.locator('[aria-controls="pn-code"]').click(); await page.fill('[data-jis-q]', 'NS60L');
    await expect(page.locator('.jis-old')).toContainText('46B24L');
    await expect(page.locator('.jis-where a').first()).toBeVisible();
    await page.goto('en/about/retail/gs-astra/by-vehicle/');
    const cards = page.locator('.bv-card:not([hidden])');
    await expect(cards).toHaveCount(12);
    await page.click('[data-bv-more]');
    await expect(cards).toHaveCount(24);
    await page.click('[data-bv-g="moto"]');
    await expect(page.locator('.bv-card:not([hidden])[data-g="car"]')).toHaveCount(0);
    await page.click('[data-bv-g=""]');
    await page.fill('[data-bv-q]', 'avanza');
    await expect.poll(() => cards.count()).toBeGreaterThan(2);
    await expect(page).toHaveURL(/q=avanza/);
    await page.fill('[data-bv-q]', 'zzzz');
    await expect(page.locator('[data-bv-empty]')).toBeVisible();
    // Range: one card per type code, a family filter and vehicle search
    await page.goto('en/about/retail/gs-astra/');
    await page.fill('#cq', 'avanza');
    await expect.poll(() => page.locator('.pc:not([hidden])').count()).toBeGreaterThan(1);
  });

  test('industrial batteries: best sellers in sales order, size pages list versions and units', async ({ page }) => {
    await page.goto('en/products/batteries/');
    const cards = page.locator('.hb-card:not([hidden])');
    await expect(cards).toHaveCount(20);
    await expect(cards.first()).toContainText('Incoe MF N100');
    await expect(page.locator('.hb-card .hb-rank').first()).toHaveText('#1');
    await page.fill('#cq', 'pc400');
    await expect(cards).toHaveCount(2);
    await expect(cards.first()).toContainText('145G51');
    await cards.first().click(); await page.locator('[data-px-d] .btn-line').click();
    await expect(page).toHaveURL(/products\/batteries\/145g51\/$/);
    await expect(page.locator('h1')).toContainText('N150');
    await expect(page.locator('.dtab-t').first()).toContainText('Incoe HD');
    await expect(page.locator('.dtab-t').nth(1)).toContainText('PC400');
  });

  test('the Aspira pages show no prices', async ({ page }) => {
    for (const p of ['', 'filters/', 'brakes/', 'engine/', 'drivetrain/', 'steering/', 'suspension/', 'body-electrical/', 'tyres/', 'battery/']) {
      await page.goto(`id/about/retail/aspira/${p}`);
      const text = await page.locator('main').innerText();
      expect(text, p).not.toMatch(/Rp\s?\d|\b\d{1,3}(\.\d{3})+\b(?!\s*(&\s*\d\.\d{3}\s*)?cc)|ISI\/DUS/i);
    }
  });
});

test.describe('tyres: Hankook & Laufenn', () => {
  test('size search and filters narrow the pattern list', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('id/about/retail/hankook-laufenn/');
    const cards = page.locator('[data-catalog] .pc');
    const all = await cards.count();
    expect(all).toBe(27);
    await page.fill('#cq', '1856515');
    const hits = page.locator('[data-catalog] .pc:not([hidden])');
    await expect.poll(() => hits.count()).toBeLessThan(all);
    expect(await hits.count()).toBeGreaterThan(1);
    await page.locator('select[name="brand"]').selectOption('Laufenn');
    await expect(hits).toHaveCount(1);
    await expect(hits.first()).toContainText('G FIT AS');
    await page.fill('#cq', '999999');
    await expect(page.locator('[data-empty]')).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('pattern page lists sizes and the finder lists every brand in a size', async ({ page }) => {
    await page.goto('id/about/retail/hankook-laufenn/laufenn-g-fit-as/');
    await expect(page.locator('h1')).toContainText('G FIT AS');
    await expect(page.locator('.pf-sizes')).toContainText('185/65R15');
    await page.goto('id/about/retail/find-by-car/?car=Toyota%7CNew%20Avanza');
    await page.click('[data-fk="tyre"]');
    const pill = page.locator('[data-fk-size="185/65R15"]');
    if (await pill.count()) await pill.click();
    const row = page.locator('[data-fk-ty]');
    await expect(row.locator('.fd-ty small', { hasText: 'Hankook' }).first()).toBeVisible();
    await expect(row.locator('.fd-ty small', { hasText: 'Laufenn' }).first()).toBeVisible();
  });
});

test.describe('tyres: Michelin', () => {
  test('motorcycle and van patterns, size search, no prices', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('id/about/retail/michelin/');
    const cards = page.locator('[data-catalog] .pc');
    expect(await cards.count()).toBe(27);
    await page.fill('#cq', '90/90-14');
    const hits = page.locator('[data-catalog] .pc:not([hidden])');
    await expect.poll(() => hits.count()).toBeLessThan(27);
    await expect(hits.filter({ hasText: 'City Extra' })).toHaveCount(1);
    for (const p of ['', 'michelin-city-extra/', 'michelin-power-6/', 'michelin-agilis-3/']) {
      await page.goto(`id/about/retail/michelin/${p}`);
      const text = await page.locator('main').innerText();
      expect(text, p).not.toMatch(/Rp\s?\d|\b\d{1,3}(\.\d{3})+\b|HET|H\.NETT|MSA|PPD|EUS/);
    }
    await expect(page.locator('.pf-sizes')).toContainText('195/80R14');
    expect(errors).toEqual([]);
  });
});

test.describe('knowledge and search tabs', () => {
  test('a chapter decodes its code and links the next chapter', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('id/resources/tyres/');
    await expect(page.locator('.kn-nav [aria-current]')).toContainText('Ban');
    await page.locator('[aria-controls="s-1"]').click(); await page.locator('[data-kd-i="4"]').click();
    await expect(page.locator('[data-kd-p="4"]')).toBeVisible();
    await expect(page.locator('[data-kd-p="4"]')).toContainText('670 kg');
    await expect(page.locator('.kn-next')).toHaveAttribute('href', /resources\/oil\//);
    expect(errors).toEqual([]);
  });

  test('finder tabs: tyre size drop-downs, oil and battery', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('id/about/retail/find-by-car/?tab=size');
    await page.selectOption('[data-ft-w]', '185');
    await page.selectOption('[data-ft-a]', '65');
    await page.selectOption('[data-ft-r]', '15');
    await expect(page.locator('[data-ft-out="size"] li').first()).toBeVisible();
    await expect(page.locator('[data-ft-out="size"]')).toContainText('Hankook');
    await page.locator('[data-ft-tab="oil"]').click();
    await page.locator('[data-ft-fuel="diesel"]').click();
    await expect(page.locator('[data-ft-out="oil"]')).toContainText('Delvac');
    await page.locator('[data-ft-tab="battery"]').click();
    await page.selectOption('[data-ft-b]', { index: 1 });
    await expect(page.locator('[data-ft-out="battery"] li').first()).toBeVisible();
    expect(errors).toEqual([]);
  });
});

test.describe('Industry stage', () => {
  test('shows machines with products, switches scenes and turns the 3D model', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('id/industries/plants-power/#smelters');
    const st = page.locator('#smelters .stage'); await st.scrollIntoViewIfNeeded();
    await expect(st.locator('[data-scene]:visible .sg-dot')).not.toHaveCount(0);
    await st.locator('[data-st="1"]').click();
    await expect(st.locator('[data-st="1"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(st.locator('.st-view.is-drawn')).toBeVisible({ timeout: 15000 });
    await expect(st.locator('[data-st-pause]')).toHaveClass(/is-off/);
    const shot = () => st.locator('canvas').evaluate((c) => c.toDataURL().length);
    await st.locator('[data-turn-in]').fill('0'); const a = await shot(); await st.locator('[data-turn-in]').fill('100');
    expect(await shot()).not.toBe(a);
  });
  for (const w of [390, 768, 1440]) test(`every stage button and label can be tapped at ${w}px`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 850 }); await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const g of ['mining-construction', 'plants-power', 'transport-plantation']) {
      await page.goto(`id/industries/${g}/`);
      const covered = await page.evaluate(() => { const out = []; document.querySelectorAll('[data-ind-tabs] [role=tab]').forEach((t) => { t.click(); const st = document.querySelector('.ind-panel:not([hidden]) .stage');
        st.querySelectorAll('[data-st]').forEach((b) => { b.click(); st.querySelectorAll('button, a, input').forEach((x) => { if (!x.checkVisibility({ visibilityProperty: true })) return; x.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }); const q = x.getClientRects()[0]; const e = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); if (e && e !== x && !x.contains(e) && !e.closest('[data-fab]')) out.push(`${t.textContent.trim()} / ${b.textContent}: ${x.textContent.trim().slice(0, 30)}`); }); }); }); return out; });
      expect(covered, g).toEqual([]);
    }
  });
  test('iPad landscape: product filters show in one row above the grid', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 }); await page.goto('id/products/tires/');
    await expect(page.locator('[data-px-f]')).toBeHidden(); await expect(page.locator('#px-picks select').first()).toBeInViewport(); await expect(page.locator('.pc').first()).toBeInViewport();
  });
  test('power plants show the turbine and link to the power plant oil page; no motion when reduced', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('id/industries/plants-power/#power');
    const st = page.locator('#power .stage'); await st.scrollIntoViewIfNeeded();
    await expect(st.locator('[data-st-pause]')).toBeHidden();
    await expect(st.locator('.st-view img').first()).toBeVisible();
    await expect(st.locator('a[href$="/products/lubricants/power-plant/"]')).toBeVisible();
    await page.waitForTimeout(800); await expect(st.locator('.st-view.is-drawn')).toHaveCount(0);
  });
});

test.describe('compact pages, step 3', () => {
  test('products: a click fills the panel, chips and brands filter, filters come from the URL', async ({ page }) => {
    const errors = watchErrors(page); await page.setViewportSize({ width: 1440, height: 800 }); await page.goto('id/products/');
    const d = page.locator('[data-px-d]'); await expect(d).toContainText('MS405'); await expect(d).toContainText('29.5R25');
    await expect(page.locator('.pc[data-f]:visible')).toHaveCount(18);
    const c = page.locator('.px-grid .pc:visible').nth(4); const name = (await c.locator('.pc-title').innerText()).trim();
    await c.click(); await expect(page).toHaveURL(/\/id\/products\/$/); await expect(d.locator('h2')).toHaveText(name);
    expect(await d.locator('[data-wa]').getAttribute('href')).toBe(await c.locator('[data-wa]').getAttribute('href'));
    await page.locator('input[name=brand][value=maxam]').check({ force: true }); await expect(page.locator('[data-cat-count]')).toHaveText(/\b7\b/); await expect(d).toContainText('Maxam');
    // A category without this brand replaces it instead of showing an empty list.
    await page.locator('input[name=category][value=batteries]').check({ force: true }); await expect(page.locator('[data-cat-count]')).toHaveText(/\b6\b/); await expect(page).toHaveURL(/\?category=batteries$/);
    await page.goto('id/products/?category=tires&industry=ports'); await expect(page.locator('.px-bar select')).toHaveValue('ports');
    await page.locator('.px-chips [data-clear]').click(); await expect(page.locator('.px-chips [data-clear]')).toHaveAttribute('aria-pressed', 'true'); await expect(page.locator('[data-cat-count]')).toHaveText('');
    expect(errors).toEqual([]);
  });
  test('products on a phone: the panel opens under the tapped row and closes again', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 }); await page.goto('id/products/');
    const d = page.locator('[data-px-d]'); await expect(d).toBeHidden(); const c = page.locator('.px-grid .pc:visible');
    await expect(c).toHaveCount(8); await c.nth(2).click(); await expect(d).toBeVisible(); await page.locator('.px-grid .pc:visible').first().click(); await expect(d.locator('.pc-more')).toBeVisible(); await expect(d).toContainText('29.5R25'); await c.nth(2).click();
    expect(await page.evaluate(() => { const v = [...document.querySelectorAll('.px-grid > *')].filter((x) => x.offsetHeight); return v.indexOf(document.querySelector('[data-px-d]')); })).toBe(4);
    await c.nth(2).click(); await expect(d).toBeHidden();
  });
  test('brand pages: one per catalogue brand, a row changes the panel, no authorised-distributor claim', async ({ page, request }) => {
    const slugs = [...new Set(require('../data/products.json').filter((p) => p.publish === 'live').map((p) => p.brand))]; expect(slugs.length).toBe(10);
    for (const lang of LANGS) for (const b of slugs) { const r = await request.get(`${lang}/products/brand/${b}/`); expect(r.status(), `${lang} ${b}`).toBe(200); expect(await r.text()).not.toMatch(/authori[sz]ed (dealer|distributor)|distributor resmi|授权经销/i); }
    await page.setViewportSize({ width: 1440, height: 800 }); await page.goto('id/products/brand/maxam/'); await expect(page).toHaveTitle(/Ban Maxam di Sulawesi/);
    await page.locator('[data-bp-row=ms905] td').nth(1).click(); await expect(page.locator('.bp-p.on h2')).toHaveText('MS905');
    await page.goto('id/products/brand/mobil/'); await expect(page.locator('[data-bp-row]:visible')).toHaveCount(8); await page.locator('[data-bp-all]').click(); await expect(page.locator('[data-bp-row]:visible')).toHaveCount(29);
    await page.setViewportSize({ width: 390, height: 844 }); await page.goto('id/products/brand/maxam/'); await page.locator('[data-bp-row=ms405] td').nth(1).click(); await expect(page).toHaveURL(/products\/tires\/ms405\/$/);
  });
  test('resources: a title opens beside the list, on phones under the title, and by link', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 800 }); await page.goto('id/resources/'); await expect(page.locator('.lx-p.on')).toHaveCount(1);
    for (const a of await page.locator('.lx-a').all()) { await a.click(); await expect(page.locator(`#${await a.getAttribute('aria-controls')}`)).toBeVisible(); await expect(page.locator('.lx-p:visible')).toHaveCount(1); }
    await page.goto('id/resources/#data-sheets'); await expect(page.locator('#data-sheets')).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 }); await page.goto('id/contact/'); await page.goto('id/resources/'); await expect(page.locator('.lx-p:visible')).toHaveCount(0);
    const a = page.locator('.lx-a').nth(2); await a.click(); await expect(page.locator('.lx-p:visible')).toHaveCount(1); await a.click(); await expect(page.locator('.lx-p:visible')).toHaveCount(0);
  });
  test('customers: a sector lights up its companies and shows its offer', async ({ page }) => {
    await page.goto('id/about/customers/'); await expect(page.locator('.kx-w li')).toHaveCount(45);
    const b = page.locator('[data-kx-f=logistics]'); await b.click(); await expect(b).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.kx-w .hi')).toHaveCount(10); await expect(page.locator('.kx-w .dim')).toHaveCount(35);
    await expect(page.locator('.kx-b:visible')).toHaveCount(1); await expect(page.locator('.kx-b:visible a[href*="industry=logistics"]')).toBeVisible();
    await page.locator('[data-kx-f=""]').click(); await expect(page.locator('.kx-w .dim')).toHaveCount(0);
  });
  test('without JavaScript the new pages still show their content', async ({ browser, baseURL }) => {
    const c = await browser.newContext({ baseURL, javaScriptEnabled: false }); const page = await c.newPage();
    await page.goto('id/products/'); await expect(page.locator('.px-grid .pc:visible')).toHaveCount(92);
    await page.goto('id/resources/'); await expect(page.locator('#catalogue')).toBeVisible();
    await page.goto('id/products/brand/mobil/'); await expect(page.locator('[data-bp-row]:visible')).toHaveCount(29); await c.close();
  });
});

test.describe('Search titles and language clean-up', () => {
  test('main pages carry the Sulawesi search words and one link path to the power plant page', async ({ page }) => {
    for (const [p, re] of [['id/', /Distributor Ban dan Oli di Sulawesi/], ['id/products/tires/', /Distributor Ban di Sulawesi/], ['id/products/lubricants/', /Distributor Oli di Sulawesi/], ['id/products/lubricants/power-plant/', /Oli Pembangkit Listrik/], ['en/products/lubricants/', /Lubricant Distributor in Sulawesi/], ['zh-cn/products/tires/', /苏拉威西轮胎经销商/]]) {
      await page.goto(p); await expect(page).toHaveTitle(re);
    }
    await page.goto('id/products/lubricants/');
    await page.locator('.cat-about a[href*="power-plant"]').click();
    await expect(page.locator('h1')).toHaveText('Oli Pembangkit Listrik di Sulawesi');
    await expect(page.locator('main a[data-wa]').first()).toHaveAttribute('href', /pembangkit%20listrik/);
  });
  test('Chinese pages use full-width punctuation, English pages have no Indonesian leftovers', async ({ page }) => {
    for (const p of ['zh-cn/products/lubricants/', 'zh-cn/about/retail/dunlop-falken/d102/', 'zh-cn/contact/']) {
      await page.goto(p); const t = await page.locator('main').innerText();
      expect(t, p).not.toMatch(/[\u4e00-\u9fff][,:.](\s|$)|。。/);
    }
    await page.goto('en/about/retail/hankook-laufenn/laufenn-g-fit-as/');
    await expect(page.locator('.pd2-bars')).toContainText('Tread life');
    await expect(page.locator('main')).not.toContainText(/Umur pemakaian|Kebisingan|1 sizes/);
  });
});

test.describe('compact pages, step 2', () => {
  test('company page: a year changes the photo and story in place; the old history address forwards here', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('id/about/history/'); await page.waitForURL(/about\/#history$/);
    await expect(page.locator('.hy-p.on .hy-n')).toHaveText('2026');
    const h = await page.locator('.hy').evaluate((e) => e.offsetHeight);
    await page.locator('[data-y="1972"]').click();
    await expect(page.locator('#y-1972')).toBeVisible(); await expect(page.locator('#y-2026')).toBeHidden();
    await expect(page.locator('[data-y="1972"]')).toHaveAttribute('aria-pressed', 'true');
    expect(await page.locator('.hy').evaluate((e) => e.offsetHeight)).toBe(h);
    expect(errors).toEqual([]);
  });
  test('awards: large photo changes on its own, stops on a pick, filter keeps one brand', async ({ page, browser, baseURL }) => {
    await page.goto('en/about/awards/'); const big = page.locator('[data-big]'); await page.locator('.aw-big').scrollIntoViewIfNeeded(); await page.mouse.move(2, 2);
    const first = await big.getAttribute('src'); await expect(big).not.toHaveAttribute('src', first, { timeout: 9000 });
    const pick = page.locator('.aw-ph a').nth(9); await pick.click(); await expect(big).toHaveAttribute('src', new URL(await pick.evaluate((a) => a.href)).href);
    await page.mouse.move(2, 2); await page.waitForTimeout(4500); await expect(pick).toHaveAttribute('aria-current', 'true');
    await page.locator('[data-f="0"]').click(); await expect(page.locator('.aw-cards > .aw-card:visible')).toHaveCount(1); await expect(page.locator('.aw-cards > .aw-card:visible li:visible')).toHaveCount(27);
    await page.locator('[data-f="4"]').click(); await expect(page.locator('.aw-w')).toBeHidden();
    await page.locator('[data-f="all"]').click(); await expect(page.locator('.aw-w')).toBeVisible(); await expect(page.locator('.aw-cards > .aw-card:visible')).toHaveCount(5);
    const c = await browser.newContext({ reducedMotion: 'reduce', baseURL }); const q = await c.newPage(); await q.goto('en/about/awards/'); await expect(q.locator('[data-aw-pause]')).toBeHidden(); await c.close();
  });
  for (const w of [390, 1440]) test(`industries: a part shows its product, buttons follow the industry at ${w}px`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 800 }); await page.goto('id/industries/mining-construction/#mining');
    const sc = page.locator('#mining [data-scene]').first(); const btn = (n) => sc.locator(`${w < 960 ? '.sg-chips button' : '.sg-dot'}[data-pt="${n}"]`);
    await expect(sc.locator('.pp:visible')).toHaveCount(1); await expect(sc.locator('.pp:visible')).toContainText('Maxam MS405');
    for (const n of [1, 2, 3]) { await btn(n).click(); await expect(btn(n)).toHaveAttribute('aria-pressed', 'true'); const p = page.locator(`#sp-mining-0-${n}`); await expect(p).toBeVisible(); expect(await p.locator('.btn-wa').getAttribute('href')).toContain(WA); }
    await expect(sc.locator('.pp:visible')).toHaveCount(1);
    await expect(page.locator('[aria-controls="cond-mining"]')).toBeVisible(); await page.locator('#tab-construction').click();
    await expect(page.locator('[aria-controls="cond-mining"]')).toBeHidden(); await page.locator('[aria-controls="cond-construction"]').click(); await expect(page.locator('#cond-construction')).toBeVisible();
  });
});

test.describe('choose by need', () => {
  const NEEDS = ['truck-bus-tires', 'truck-bias-tires', 'heavy-equipment-tires', '4x4-pickup-tires', 'diesel-engine-oil', 'hydraulic-oil', 'gear-oil', 'grease'];
  test('overview links to every need and to the power plant page', async ({ page }) => {
    await page.goto('id/products/choose/');
    for (const n of [...NEEDS, 'power-plant']) await expect(page.locator(`main .nq-hub a[href*="/${n}/"]`)).toHaveCount(1);
  });
  for (const n of NEEDS) test(`${n}: every column shows its own products and message`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`en/products/choose/${n}/`);
    const cols = page.locator('[data-nq-c]');
    for (let i = 0; i < await cols.count(); i += 1) {
      const key = await cols.nth(i).getAttribute('data-nq-c'); await cols.nth(i).click();
      await expect(cols.nth(i)).toHaveAttribute('aria-pressed', 'true');
      const panel = page.locator('[data-nq-p].on'); await expect(panel).toHaveCount(1); await expect(panel).toHaveAttribute('data-nq-p', key);
      const rows = page.locator('[data-nq-r].on'); const c = await rows.count(); expect(c).toBeGreaterThan(0);
      for (let r = 0; r < c; r += 1) { await expect(rows.nth(r)).toBeVisible(); expect((await rows.nth(r).getAttribute('data-nq-r')).split(' ')).toContain(key); }
      await expect(panel).toContainText(`${c} matching`);
      const msg = new URL(await panel.locator('a.btn').first().getAttribute('href')).searchParams.get('text');
      expect(msg).toContain('I need:'); expect(msg).toContain(`products/choose/${n}/`);
    }
  });
  test('phone shows only matching products until "show all"', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('id/products/choose/truck-bus-tires/');
    await page.locator('[data-nq-c="12.00R24"]').click();
    const on = await page.locator('[data-nq-r].on').count();
    await expect(page.locator('[data-nq-r]:visible')).toHaveCount(on);
    await page.locator('[data-nq-all]').click();
    await expect(page.locator('[data-nq-r]:visible')).toHaveCount(22);
  });
});

test.describe('compact pages, step 5', () => {
  const R = 'about/retail';
  const PAGES = ['products/tires/ms405/', 'products/grease/mobilgrease-xhp/', 'products/batteries/145g51/', 'resources/oil/', `${R}/battery-guide/`, `${R}/dunlop-falken/blue-response-tg/`, `${R}/dunlop-falken/reading-a-tyre/`, `${R}/dunlop-falken/technology/`, `${R}/incoe/premium/`, `${R}/mobil-1/aiop-0w20/`, `${R}/mobil-1/know-your-oil/`, `${R}/hankook-laufenn/hankook-ventus-prime4/`];
  test('tabs: the first block is open, every button opens its own block', async ({ page }) => {
    for (const p of PAGES) {
      await page.goto(`en/${p}`); const open = page.locator('.pn > .mr-p:visible');
      await expect(open, p).toHaveCount(1);
      for (const b of await page.locator('.pn > .mr-b button').all()) {
        await b.click(); await expect(open, p).toHaveCount(1); await expect(open).toHaveAttribute('id', await b.getAttribute('aria-controls'));
        expect((await open.innerText()).trim().length + await open.locator('img').count(), p).toBeGreaterThan(0);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), p).toBeLessThanOrEqual(1);
    }
  });
  test('a link to a place inside a closed tab opens that tab', async ({ page }) => {
    await page.goto(`id/${R}/mobil-1/know-your-oil/#api`); await expect(page.locator('#api')).toBeVisible();
    await page.goto(`id/${R}/battery-guide/#h-safe`); await expect(page.locator('#pn-safe')).toBeVisible();
    await page.goto('id/services/site-support/#field'); await expect(page.locator('#field')).toBeVisible();
  });
  test('without JavaScript every block shows', async ({ browser, baseURL }) => {
    const c = await browser.newContext({ baseURL, javaScriptEnabled: false }); const page = await c.newPage();
    for (const p of [`${R}/battery-guide/`, 'products/tires/ms405/', `${R}/aspira/engine/`]) {
      await page.goto(`id/${p}`); for (const x of await page.locator('.pn > .mr-p, .ap-cat').all()) await expect(x).toBeVisible();
    }
    await c.close();
  });
  test('Aspira tables: one group at a time, short first, search looks through all', async ({ page }) => {
    await page.goto(`id/${R}/aspira/engine/`); const rows = page.locator('[data-tf-group] tbody tr:visible, .ap-cat tbody tr:visible');
    await expect(page.locator('.ap-cat:visible')).toHaveCount(1); await expect(rows).toHaveCount(12);
    await page.locator('[data-tf-all]:visible').click(); expect(await rows.count()).toBeGreaterThan(12);
    await page.locator('[data-tf-cat]').nth(2).click(); await expect(page.locator('.ap-cat:visible')).toHaveCount(1); await expect(page.locator('[data-tf-cat]').nth(2)).toHaveAttribute('aria-pressed', 'true');
    await page.locator('input[type=search]:visible').first().fill('avanza'); await expect.poll(() => page.locator('.ap-cat:visible').count()).toBeGreaterThan(1);
  });
  test('phones: tables read as entries, nothing has to be moved sideways', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    for (const p of [`${R}/aspira/engine/`, `${R}/aspira/battery/`, 'products/tires/ms405/', 'products/batteries/145g51/', 'services/lubrication/']) {
      await page.goto(`id/${p}`);
      expect(await page.locator('main *').evaluateAll((l) => l.filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(e).overflowX)).map((e) => e.className)), p).toEqual([]);
    }
    await page.goto(`id/${R}/aspira/engine/`);
    const box = await page.locator('.ap-cat:visible td[data-l="Nomor Aspira"]').first().boundingBox(); expect(box.x + box.width).toBeLessThanOrEqual(375);
  });
  test('battery by vehicle on a phone: makes are a list', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 }); await page.goto(`id/${R}/gs-astra/by-vehicle/`);
    const cards = page.locator('.bv-card:not([hidden])'); await expect(cards).toHaveCount(8);
    await page.locator('[data-bv-ms]').selectOption('Honda'); await expect(cards.first()).toContainText('Honda'); await expect(page).toHaveURL(/m=Honda/);
  });
});

// Our own drawings (src/lib/drawings.js): power plant, two services, three guides, industries overview.
test.describe('drawings', () => {
  for (const lang of ['id', 'en', 'zh-cn']) test(`${lang}: a point on the power plant opens its oil, and the full list stays on the page`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 800 }); await page.goto(`${lang}/products/lubricants/power-plant/`);
    const st = page.locator('.dw-stage'); await expect(st.locator('.pp:visible')).toHaveCount(1);
    for (const n of [2, 4, 6, 8]) { await st.locator(`.sg-dot[data-pt="${n}"]`).click(); await expect(st.locator(`#pw-${n}`)).toBeVisible(); await expect(st.locator('.pp:visible')).toHaveCount(1); await expect(st.locator('.dw-pic')).toHaveAttribute('data-on', String(n)); }
    await page.locator('[aria-controls="pw-list"]').click(); await expect(page.locator('#pw-list .sl tbody tr').first()).toBeVisible();
    expect(await page.locator('#pw-list .sl tbody tr').count()).toBeGreaterThan(8);
  });
  for (const [p, id] of [['services/lubrication/', 'lb'], ['services/tires/', 'tr']]) test(`${p}: six points change the text and the sample report opens`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 }); await page.goto(`id/${p}`);
    const d = page.locator('.dw'); await expect(d.locator('.dw-c button')).toHaveCount(6);
    for (const n of [3, 6]) { await d.locator(`.dw-c [data-pt="${n}"]`).click(); await expect(d.locator(`#${id}-${n}`)).toBeVisible(); await expect(d.locator('.pp-t.on')).toHaveCount(1); await expect(d.locator(`.sg-dot[data-pt="${n}"]`)).toHaveAttribute('aria-pressed', 'true'); }
    const ex = page.locator('.svp-ex'); await expect(ex.locator('.mock-stage')).toBeHidden(); await ex.locator('summary').click(); await expect(ex.locator('.mock-stage')).toBeVisible();
  });
  test('guides show their figure and keep their text; industries overview opens its two blocks', async ({ page }) => {
    await page.goto('en/resources/tire-inspection-checklist/'); await expect(page.locator('.fg-w li')).toHaveCount(3); await expect(page.locator('.ar-g')).toContainText('Tire life can only be compared');
    await page.goto('en/resources/cheap-or-good-tires/'); await expect(page.locator('.fg-c li')).toHaveCount(3); await expect(page.locator('.fg')).toContainText('1.6'); await expect(page.locator('.ar-g')).toContainText('The result can also go the other way');
    await page.goto('en/resources/engine-oil-api-categories/'); await expect(page.locator('.fg-l li')).toHaveCount(5); await expect(page.locator('.ar-g')).toContainText('The reverse is not true');
    await page.goto('id/industries/'); await expect(page.locator('.grp-card')).toHaveCount(3);
    for (const k of ['ih-ben', 'ih-flow']) { await page.locator(`[aria-controls="${k}"]`).click(); await expect(page.locator(`#${k}`)).toBeVisible(); }
  });
});

test.describe('one place for each block', () => {

  test('shared blocks appear once and other pages link to them', async ({ page }) => {
    for (const p of ['mining-construction', 'plants-power', 'transport-plantation']) { await page.goto(`id/industries/${p}/`); await expect(page.locator('#ih-ben, #ben, #pub')).toHaveCount(0); }
    await page.goto('id/industries/mining-construction/'); const pub = page.locator('.in-more a[href$="services/#pub"]'); await expect(pub).toBeVisible();
    await page.locator('#tab-construction').click(); await expect(pub).toBeHidden(); await page.locator('#tab-mining').click();
    await pub.click(); await expect(page.locator('#pub')).toBeVisible();
    for (const p of ['lubricants', 'grease']) { await page.goto(`id/products/${p}/`); await expect(page.locator('.cs-card')).toHaveCount(0); await expect(page.locator('main a[href$="services/#pub"]')).toHaveCount(1); }
    await page.goto('id/about/customers/'); await expect(page.locator('.p3-brands')).toHaveCount(0);
    await page.goto('id/products/'); await page.click('[aria-controls=px-more]'); await expect(page.locator('#px-more a')).toHaveCount(22);
    await page.goto('id/industries/'); await page.click('[aria-controls=ih-ben]'); await expect(page.locator('#ih-ben')).toContainText('gudang di Sulawesi dan Jakarta');
  });
  test('footer: headings are links; contact details only where the page has no contact bar', async ({ page }) => {
    await page.goto('id/products/'); expect(await page.locator('.ftr h3 a').evaluateAll((l) => l.map((a) => a.getAttribute('href').split('/id/')[1]))).toEqual(['about/', 'products/', 'industries/', 'services/']);
    await expect(page.locator('.ftr')).not.toContainText('Semua '); await expect(page.locator('.ftr a[href^="mailto:"]')).toHaveCount(0);
    await page.goto('id/contact/'); await expect(page.locator('.ftr a[href^="mailto:"]')).toHaveCount(1);
  });
});

test.describe("What's New", () => {
  test('list: newest first, drafts and broken posts left out, category filter, show more', async ({ page }) => {
    await page.goto('id/whats-new/'); const shown = page.locator('.nw-g > li:visible');
    await expect(shown.first()).toContainText('Contoh Uji Hanya Bahasa Indonesia'); await expect(page.locator('main')).not.toContainText(/draf/i);
    await expect(page.locator('.subnav')).toHaveCount(0); await expect(page.locator('.nw-g > li')).toHaveCount(9); await expect(page.locator('.nw-m')).toBeHidden();
    await page.click('[data-nw-f=field]'); await expect(shown).toHaveCount(7); await page.locator('.nw-g > li:visible a').first().click(); await expect(page.locator('#field-haul-road-tires')).toBeVisible();
    expect((await page.goto('id/whats-new/2026-12-22-draf/')).status()).toBe(404);
  });
  test('post: text is escaped, headings and lists work, other languages fall back', async ({ page }) => {
    await page.goto('id/whats-new/2026-12-20-contoh-uji/'); await expect(page.locator('h1')).toContainText('<b>'); await expect(page.locator('.nw-b li').nth(1)).toHaveText('Poin <script>alert(1)</script>'); await expect(page.locator('.nw-b script')).toHaveCount(0);
    await expect(page.locator('.nw-b a')).toHaveAttribute('href', 'https://example.com/a'); expect(await page.locator('.nw-ph img').first().evaluate((i) => i.naturalWidth)).toBe(1600);
    await expect(page.locator('.nw-b td')).toHaveText(['7.50-16', '<b>100']); await expect(page.locator('.nw-x a').first()).toHaveAttribute('href', /\/id\/products\/tires\/$/); await expect(page.locator('.nw-src a')).toHaveAttribute('href', 'https://example.com/b');
    expect(decodeURIComponent(await page.locator('.nw-ask a').getAttribute('href'))).toContain('Saya ingin bertanya soal uji.');
    await expect(page.locator('.nw-cr a')).toHaveText(['Pemotret Uji', 'CC BY 4.0']);
    await page.goto('en/whats-new/2026-12-20-contoh-uji/'); await expect(page.locator('.nw-b h2')).toHaveText('What We Did');
    await page.goto('en/whats-new/2026-12-21-hanya-indonesia/'); await expect(page.locator('article')).toHaveAttribute('lang', 'id'); await expect(page.locator('article')).toContainText('available in Indonesian');
  });
  test('accessible and fits every width', async ({ page }) => {
    const { AxeBuilder } = require('@axe-core/playwright');
    for (const w of [1440, 768, 390, 375]) for (const p of ['id/whats-new/', 'id/whats-new/2026-12-20-contoh-uji/', 'admin/']) { await page.setViewportSize({ width: w, height: 844 }); await page.goto(p); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), p + w).toBeLessThanOrEqual(0); if (w === 1440 || w === 390) expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()).violations.map((v) => v.id), p + w).toEqual([]); }
  });

  // The GitHub API is replaced by a small stand-in, so these tests never write anywhere.
  const gh = async (page, { files = {}, deny = false, conflict = 0 } = {}) => {
    const st = { files: { ...files }, blobs: {}, commits: [], n: 0, conflict, auth: new Set() }; let tree = null;
    Object.entries(files).forEach(([p, v]) => { st.blobs['b' + p] = v; });
    await page.route('https://raw.githubusercontent.com/**', (r) => r.fulfill({ status: 200, contentType: 'image/jpeg', body: require('fs').readFileSync('tests/fixtures/news/2026-12-20-contoh-uji/p-1-s.jpg') }));
    await page.route('https://api.github.com/**', async (r) => {
      const q = r.request(), u = new URL(q.url()).pathname.replace('/repos/rol4ndrustan-creator/CPHWeb', ''), b = q.postDataJSON && q.method() !== 'GET' ? q.postDataJSON() : null; const h = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
      const ok = (j, status = 200) => r.fulfill({ status, headers: h, json: j }); if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: h });
      st.auth.add(q.headers().authorization); if (deny) return ok({ message: 'Bad credentials' }, 401);
      if (u.startsWith('/git/ref/')) return ok({ object: { sha: 'c' + st.commits.length } });
      if (q.method() === 'GET' && u.startsWith('/git/commits/')) return ok({ tree: { sha: 't' } });
      if (q.method() === 'GET' && u.startsWith('/git/trees/')) return ok({ tree: Object.keys(st.files).map((p) => ({ path: p, type: 'blob', sha: 'b' + p })) });
      if (q.method() === 'GET' && u.startsWith('/git/blobs/')) return ok({ content: Buffer.from(st.blobs[decodeURIComponent(u.slice(11))]).toString('base64') });
      if (u === '/git/blobs') { const sha = 'n' + st.n++; st.blobs[sha] = b.encoding === 'base64' ? Buffer.from(b.content, 'base64') : b.content; return ok({ sha }); }
      if (u === '/git/trees') { tree = b; return ok({ sha: 'nt' }); }
      if (u === '/git/commits') { st.last = b; return ok({ sha: 'nc' }); }
      if (q.method() === 'PATCH') { if (st.conflict-- > 0) return ok({ message: 'not a fast forward' }, 422); st.commits.push({ ...st.last, tree, force: b.force, ref: u }); return ok({}); }
      return ok({}, 404);
    });
    return st;
  };
  const login = async (page) => { await page.goto('admin/'); await page.fill('#token', 'kode-uji'); await page.click('#login button'); };
  test('admin: a new post with a photo is saved as one commit in the format the site builds', async ({ page }) => {
    const st = await gh(page, { conflict: 1 }); await login(page); await page.click('#new');
    await page.setInputFiles('#files', 'src/assets/img/kendari-drum-hall.jpg'); await expect(page.locator('#photos li')).toHaveCount(1);
    await page.click('#pub'); await expect(page.locator('#msg')).toContainText('judul');
    await page.fill('#date', '2026-12-31'); await page.fill('#title', 'Pelatihan Pelumasan di Kendari'); await page.fill('#summary', 'Ringkas.'); await page.fill('#body', 'Satu.\n\n## Dua\n- tiga'); await expect(page.locator('#prev h2')).toHaveText('Dua');
    await page.click('#pub'); await expect(page.locator('#msg')).toContainText('Centang'); expect(st.commits).toHaveLength(0);
    await page.click('[data-l=en]'); await page.fill('#title', 'Training'); await page.check('#ok'); await page.click('#pub'); await expect(page.locator('#msg')).toContainText('English belum lengkap'); await page.fill('#title', '');
    await page.click('#pub'); await expect(page.locator('#d-h')).toHaveText('Sedang Diterbitkan'); expect(st.commits).toHaveLength(1);
    const c = st.commits[0]; expect(c.force).toBe(false); expect(c.ref).toBe('/git/refs/heads/claude/cph-v2'); expect(c.tree.base_tree).toBe('t'); expect(c.tree.tree).toHaveLength(3); expect([...st.auth]).toEqual(['Bearer kode-uji']);
    const slug = '2026-12-31-pelatihan-pelumasan-di-kendari'; expect(c.tree.tree.every((f) => f.path.startsWith(`news/${slug}/`))).toBe(true);
    const fs = require('fs'), dir = fs.mkdtempSync(require('os').tmpdir() + '/news-'); fs.mkdirSync(`${dir}/${slug}`); c.tree.tree.forEach((f) => fs.writeFileSync(`${dir}/${f.path.slice(5)}`, st.blobs[f.sha]));
    const out = require('child_process').execFileSync('node', ['-e', "const p=require('./src/lib/news').posts();console.log(JSON.stringify([p.length,p[0].slug,p[0].title,p[0].photos[0].w]))"], { env: { ...process.env, NEWS_DIR: dir } }).toString(); fs.rmSync(dir, { recursive: true });
    expect(JSON.parse(out)).toEqual([1, slug, { id: 'Pelatihan Pelumasan di Kendari' }, 840]);
    expect(await page.locator('#cap').inputValue()).toContain(`/id/whats-new/${slug}/`); expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('kode-uji');
  });
  test('admin: edit, delete, wrong code and someone else saving first', async ({ page }) => {
    const p = 'news/2026-12-20-contoh-uji/', files = { [p + 'post.json']: require('fs').readFileSync(`tests/fixtures/${p}post.json`, 'utf8'), [p + 'p-1.jpg']: 'x', [p + 'p-1-s.jpg']: 'x' };
    const st = await gh(page, { files }); await login(page); await expect(page.locator('#posts b')).toHaveText('Contoh uji: pelatihan pelumasan <b>');
    await page.click('[data-ed]'); await page.fill('#title', 'Judul baru'); await page.check('#ok'); await page.click('#pub'); await expect(page.locator('#d-h')).toHaveText('Sedang Diterbitkan'); expect(st.commits[0].tree.tree.map((f) => f.path)).toEqual([p + 'post.json']);
    const kept = JSON.parse(st.files[p + 'post.json']), was = JSON.parse(require('fs').readFileSync(`tests/fixtures/${p}post.json`, 'utf8')); for (const k of ['links', 'sources', 'ask']) expect(kept[k]).toEqual(was[k]); expect(kept.photos[0].credit).toEqual(was.photos[0].credit);
    await page.click('#d-back'); await page.click('[data-ed]'); await page.check('#ok'); const own = st.files; st.files = {}; await page.click('#pub'); await expect(page.locator('#msg')).toContainText('diubah orang lain'); st.files = own;
    page.on('dialog', (d) => d.accept()); await page.click('#back'); await page.click('[data-rm]'); await expect(page.locator('#msg')).toContainText('Terhapus'); expect(st.commits[1].tree.tree).toHaveLength(3); expect(st.commits[1].tree.tree.every((f) => f.sha === null)).toBe(true);
    await page.unroute('https://api.github.com/**'); await gh(page, { deny: true }); await page.click('#out'); await login(page); await expect(page.locator('#msg')).toContainText('Kode akses salah'); await expect(page.locator('#v-login')).toBeVisible();
  });
});
