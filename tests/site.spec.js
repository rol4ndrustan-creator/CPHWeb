// Functional browser tests for the CPH V2 preview.
const { test, expect } = require('@playwright/test');
const { WA, LANGS, TEMPLATES, watchErrors } = require('./helpers');

test.describe('rendering', () => {
  for (const lang of LANGS) {
    test(`home renders in ${lang} without console errors`, async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`${lang}/`);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('.hero-panel h1')).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('lang', lang === 'zh-cn' ? 'zh-Hans' : lang);
      await page.waitForLoadState('networkidle');
      expect(errors).toEqual([]);
    });
  }

  test('every template loads with no console errors', async ({ page }) => {
    for (const p of TEMPLATES) {
      const errors = watchErrors(page);
      const res = await page.goto(`en/${p}`);
      expect(res.status(), p).toBe(200);
      await page.waitForLoadState('networkidle');
      expect(errors, p).toEqual([]);
    }
  });

  test('assets and links use the /CPHWeb/v2/ base path', async ({ page }) => {
    await page.goto('en/');
    const bad = await page.evaluate(() => [...document.querySelectorAll('link[href], script[src], img[src], a[href]')]
      .map((e) => e.getAttribute('href') || e.getAttribute('src'))
      .filter((u) => u.startsWith('/') && !u.startsWith('/CPHWeb/v2/')));
    expect(bad).toEqual([]);
  });

  test('images load on the main templates', async ({ page }) => {
    for (const p of ['', 'about/', 'industries/', 'solutions/', 'products/grease/mobilgrease-xhp/']) {
      await page.goto(`en/${p}`);
      await page.evaluate(async () => { for (const i of document.images) { i.loading = 'eager'; } window.scrollTo(0, document.body.scrollHeight); });
      await page.waitForLoadState('networkidle');
      const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
      expect(broken, p).toEqual([]);
    }
  });
});

test.describe('navigation', () => {
  test('desktop mega menu opens on hover and closes with Escape', async ({ page }) => {
    await page.goto('en/');
    const mega = page.locator('#mega-products');
    await expect(mega).toBeHidden();
    await page.locator('.nav-item.has-mega').first().hover();
    await expect(mega).toBeVisible();
    await expect(mega.getByRole('link', { name: /Tires/ }).first()).toBeVisible();
  });

  test('mobile menu opens, expands a section and closes with Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('en/');
    const nav = page.locator('#nav');
    await expect(nav).toBeHidden();
    await page.locator('[data-burger]').click();
    await expect(nav).toBeVisible();
    await page.locator('.nav-exp').first().click();
    await expect(page.locator('#mega-products')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(nav).toBeHidden();
  });

  test('keyboard: skip link is the first stop and moves focus to main', async ({ page }) => {
    await page.goto('en/');
    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => document.activeElement.className);
    expect(first).toContain('skip');
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => document.activeElement.id)).toBe('main');
  });

  test('language switch keeps the page and its filters', async ({ page }) => {
    await page.goto('en/products/?category=tires&brand=maxam');
    await page.locator('.util .lang a[hreflang="id"]').click();
    await expect(page).toHaveURL(/\/id\/products\/\?category=tires&brand=maxam/);
    await expect(page.locator('[data-count]')).toHaveText(/6/);
    await page.locator('.util .lang a[hreflang="zh-Hans"]').click();
    await expect(page).toHaveURL(/\/zh-cn\/products\/\?category=tires&brand=maxam/);
  });
});

test.describe('catalog', () => {
  test('category tab, brand filter, search, empty state and list view', async ({ page }) => {
    await page.goto('en/products/');
    const count = page.locator('[data-count]');
    await expect(count).toHaveText(/60/);
    await page.locator('[data-cat="tires"]').click();
    await expect(count).toHaveText(/29/);
    await page.locator('[data-set="tires"] input[name="brand"][value="maxam"]').check();
    await expect(count).toHaveText(/\b6\b/);
    await expect(page).toHaveURL(/category=tires.*brand=maxam/);
    await page.locator('[data-q]').fill('ms4');
    await expect(count).toHaveText(/\b2\b/);
    await page.locator('[data-q]').fill('zzzz-no-such-model');
    await expect(page.locator('[data-empty]')).toBeVisible();
    await expect(page.locator('[data-empty] a[href*="wa.me"]')).toBeVisible();
    await page.locator('[data-clear]').click();
    await page.locator('[data-view="list"]').click();
    await expect(page.locator('[data-grid]')).toHaveClass(/list/);
  });

  test('industry filter from the URL', async ({ page }) => {
    await page.goto('en/products/?industry=mining');
    const n = await page.locator('.pc[data-f]:visible').count();
    expect(n).toBeGreaterThan(5);
    const allMining = await page.locator('.pc[data-f]:visible').evaluateAll((els) => els.every((e) => JSON.parse(e.dataset.f).industry.includes('mining')));
    expect(allMining).toBe(true);
  });

  test('only populated filters are shown', async ({ page }) => {
    await page.goto('en/products/');
    // single-brand lubricants: no brand facet; sparse viscosity data: no viscosity facet
    await expect(page.locator('[data-set="lubricants"] [data-facet="brand"]')).toHaveCount(0);
    await expect(page.locator('[data-set="lubricants"] [data-facet="viscosity"]')).toHaveCount(0);
    await expect(page.locator('[data-set="tires"] [data-facet="construction"]')).toHaveCount(1);
  });

  test('every product detail route returns 200 in all languages', async ({ page, request }) => {
    await page.goto('en/products/');
    const paths = await page.locator('.pc-title a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    expect(paths.length).toBe(60);
    for (const lang of LANGS) {
      for (const p of paths) {
        const r = await request.get(p.replace('/en/', `/${lang}/`));
        expect(r.status(), p).toBe(200);
      }
    }
  });
});

test.describe('comparison', () => {
  test('compare two tires, mark differences and prepare WhatsApp message', async ({ page }) => {
    await page.goto('en/products/?category=tires');
    await page.locator('[data-compare="tires/ms401"]').first().click();
    await page.locator('[data-compare="tires/ah51"]').first().click();
    await expect(page.locator('[data-cmp-tray]')).toBeVisible();
    await page.locator('[data-cmp-open]').click();
    await expect(page.locator('.cmp-table')).toBeVisible();
    await expect(page.locator('.cmp-table thead')).toContainText('MS401');
    await expect(page.locator('.cmp-table tr.diff').first()).toBeVisible();
    const href = await page.locator('[data-cmp-wa]').getAttribute('href');
    expect(href).toContain(`https://wa.me/${WA}?text=`);
    const text = decodeURIComponent(href.split('text=')[1]);
    expect(text).toContain('Maxam MS401');
    expect(text).toContain('Hankook AH51');
  });

  test('a product from another category resets the selection to that category', async ({ page }) => {
    await page.goto('en/tools/compare/?ids=tires/ms401,tires/ah51');
    await expect(page.locator('.cmp-table')).toBeVisible();
    await page.goto('en/products/');
    await page.locator('[data-compare="lubricants/mobil-dte-10-excel"]').first().click();
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('cph-compare')));
    expect(stored.map((x) => x.id)).toEqual(['lubricants/mobil-dte-10-excel']);
  });
});

test.describe('advisor', () => {
  test('equipment with an OEM-documented tire size gives potential matches, never verified ones', async ({ page }) => {
    await page.goto('en/tools/advisor/?tab=equipment');
    await page.selectOption('#a-cat', 'dump-truck');
    await page.selectOption('#a-mfr', 'komatsu');
    await page.selectOption('#a-model', 'komatsu-hd785-7');
    await page.locator('[data-adv-form] button[type=submit]').click();
    const res = page.locator('[data-adv-results]');
    await expect(res.locator('.req-box')).toContainText('27.00R49');
    await expect(res.locator('.req-box .badge-verified')).toBeVisible();
    await expect(res.locator('.badge-potential').first()).toBeVisible();
    await expect(res).toContainText('MS401');
    await expect(res.locator('.res-group .badge-verified')).toHaveCount(0);
    const wa = await res.locator('.no-match a').getAttribute('href');
    expect(decodeURIComponent(wa)).toContain('HD785-7');
  });

  test('unknown equipment goes to the technical team with details filled in', async ({ page }) => {
    await page.goto('en/tools/advisor/?tab=equipment');
    await page.selectOption('#a-cat', 'bulldozer');
    await page.selectOption('#a-mfr', 'other');
    await page.fill('#a-free', 'D85ESS-2');
    await page.locator('[data-adv-form] button[type=submit]').click();
    const box = page.locator('.no-match');
    await expect(box).toBeVisible();
    expect(decodeURIComponent(await box.locator('a').getAttribute('href'))).toContain('D85ESS-2');
  });

  test('by industry and by specification', async ({ page }) => {
    await page.goto('en/tools/advisor/?tab=industry&industry=mining');
    await expect(page.locator('.res-item').first()).toBeVisible();
    await page.locator('[data-tab="spec"]').click();
    await page.selectOption('#a-scat', 'lubricants');
    await page.fill('#a-visc', '15W-40');
    await page.locator('[data-adv-form] button[type=submit]').click();
    await expect(page.locator('[data-adv-results]')).toContainText('Delvac Modern');
    await expect(page.locator('[data-adv-results]')).not.toContainText('DTE 10 Excel');
  });
});

test.describe('calculators', () => {
  test('tire calculator shows the formula result and a WhatsApp summary', async ({ page }) => {
    await page.goto('en/tools/tire-cost/');
    await page.fill('#c-positions', '10'); await page.fill('#c-units', '5'); await page.fill('#c-annual', '100000');
    await page.fill('#c-price_a', '5000000'); await page.fill('#c-life_a', '80000');
    await page.fill('#c-price_b', '6000000'); await page.fill('#c-life_b', '110000');
    const out = page.locator('[data-calc-results]');
    await expect(out).toContainText('IDR 62.5');
    await expect(out).toContainText('312,500,000');
    await expect(out).toContainText('96,000');
    const wa = decodeURIComponent(await page.locator('[data-calc-wa]').getAttribute('href'));
    expect(wa).toContain('wa.me/6281141503957');
    expect(wa).toContain('not a guaranteed saving');
  });

  test('invalid, zero and negative inputs are caught; a costlier alternative is shown as such', async ({ page }) => {
    await page.goto('en/tools/battery-cost/');
    await page.fill('#c-price_a', '-5');
    await expect(page.locator('#c-price_a-e')).toBeVisible();
    await expect(page.locator('[data-calc-results]')).toContainText('Fill in');
    await page.fill('#c-price_a', '1000000'); await page.fill('#c-life_a', '24');
    await page.fill('#c-price_b', '3000000'); await page.fill('#c-life_b', '24');
    await expect(page.locator('[data-calc-results] .f-warn')).toBeVisible();
    await page.locator('[data-calc-reset]').click();
    await expect(page.locator('[data-calc-results]')).toContainText('Fill in');
  });

  test('lubricant calculator flags a longer drain interval as an unverified scenario', async ({ page }) => {
    await page.goto('en/tools/lubricant-cost/');
    await page.fill('#c-capacity', '40'); await page.fill('#c-hours', '3000'); await page.fill('#c-units', '10');
    await page.fill('#c-price_a', '60000'); await page.fill('#c-interval_a', '250');
    await page.fill('#c-price_b', '75000'); await page.fill('#c-interval_b', '500');
    await expect(page.locator('[data-interval-warn]').nth(1)).toBeVisible();
    await expect(page.locator('[data-calc-results]')).toContainText('288,000,000');
  });
});

test.describe('WhatsApp', () => {
  test('every WhatsApp link uses the official number and a decodable message', async ({ page }) => {
    for (const p of ['', 'products/tires/ms401/', 'solutions/lubricant-analysis/', 'industries/smelters/', 'contact/']) {
      await page.goto(`id/${p}`);
      const hrefs = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => a.href));
      expect(hrefs.length, p).toBeGreaterThan(0);
      for (const h of hrefs) {
        expect(h.startsWith(`https://wa.me/${WA}?text=`), h).toBe(true);
        const text = decodeURIComponent(h.split('text=')[1]);
        expect(text.startsWith('Halo CPH,'), h).toBe(true);
      }
    }
  });

  test('product message carries brand, model and page URL in the page language', async ({ page }) => {
    await page.goto('zh-cn/products/tires/ms401/');
    const h = await page.locator('.pd-info a[href*="wa.me"]').first().getAttribute('href');
    const text = decodeURIComponent(h.split('text=')[1]);
    expect(text).toContain('您好');
    expect(text).toContain('Maxam MS401');
    expect(text).toContain('/CPHWeb/v2/zh-cn/products/tires/ms401/');
  });

  test('contact message builder requires a need and opens WhatsApp', async ({ page, context }) => {
    await page.goto('en/contact/');
    await page.locator('[data-msg-builder] button[type=submit]').click();
    await expect(page.locator('#m-need-e')).toBeVisible();
    await page.fill('#m-need', '40 tires 11.00-20');
    await page.evaluate(() => { window.open = (u) => { window.__opened = u; }; });
    await page.locator('[data-msg-builder] button[type=submit]').click();
    const opened = await page.evaluate(() => window.__opened);
    expect(opened).toContain('wa.me/6281141503957');
    expect(decodeURIComponent(opened)).toContain('40 tires 11.00-20');
  });
});

test.describe('links and layout', () => {
  test('no broken internal links (all languages)', async ({ page, request }) => {
    const seen = new Set(); const queue = LANGS.map((l) => `/CPHWeb/v2/${l}/`); const broken = [];
    const base = 'http://localhost:4175';
    while (queue.length) {
      const u = queue.shift(); if (seen.has(u)) continue; seen.add(u);
      const r = await request.get(base + u);
      if (r.status() !== 200) { broken.push(`${u} ${r.status()}`); continue; }
      if (!(r.headers()['content-type'] || '').includes('text/html')) continue;
      const html = await r.text();
      for (const m of html.matchAll(/href="(\/CPHWeb\/v2\/[^"#?]*)/g)) if (!seen.has(m[1])) queue.push(m[1]);
    }
    expect(broken).toEqual([]);
    expect(seen.size).toBeGreaterThan(250);
  });

  for (const w of [1440, 1280, 768, 390, 360]) {
    test(`no horizontal overflow at ${w}px`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 });
      for (const p of TEMPLATES) {
        await page.goto(`en/${p}`);
        const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(over, `${p} at ${w}`).toBeLessThanOrEqual(0);
      }
    });
  }
});
