// Machines, search and WhatsApp references (design of 2026-12-29).
const { test, expect } = require('@playwright/test');
const { LANGS, WA, watchErrors } = require('./helpers');
const M = require('../src/lib/machines');

const ids = (size) => M.tiresFor([size])[0].products.map((p) => p.id);
const wa = (href) => { const u = new URL(href); expect(u.pathname).toBe('/' + WA); return u.searchParams.get('text'); };

test.describe('size matching', () => {
  test('matches a factory size exactly and keeps radial and bias apart', () => {
    expect(ids('29.5R25').sort()).toEqual(['tires/ms301', 'tires/ms405']);
    expect(ids('29.5-25')).toEqual([]);
    expect(ids('26.5R25')).toEqual([]);
    expect(ids('27.00R49')).toEqual([]);
    expect(ids('23.5-25')).toEqual(['tires/cl728']);
    expect(ids('23.5R25')).toEqual(['tires/cb760']);
    expect(ids('185R14').length).toBeGreaterThan(0);
  });
});

test.describe('search', () => {
  const Q = [['HD785', /27\.00R49/], ['hd 785-7', /27\.00R49/], ['WA500', /29\.5R25/], ['Hino 500', /11\.00/], ['27.00R49', /27\.00R49/], ['29.5 r25', /29\.5R25/], ['N100', /N100/], ['15w40', /15W-40/], ['15W-40', /15W-40/], ['ISO VG 46', /DTE/]];
  for (const lang of LANGS) {
    test(`common queries find the right thing (${lang})`, async ({ page }) => {
      await page.goto(`${lang}/`); await page.locator('[data-search-open]').click();
      const box = page.locator('#search-panel [data-search] input'); const out = page.locator('#search-panel [data-search-out]');
      for (const [q, re] of [...Q, [{ id: 'ekskavator', en: 'excavator', 'zh-cn': '挖掘机' }[lang], /Excavator|Ekskavator|挖掘机/], [{ id: 'pin bucket', en: 'bucket pins', 'zh-cn': '铲斗销轴' }[lang], /XHP/]]) {
        await box.fill(q); await expect(out.locator('a[data-hit]').first(), q).toBeVisible();
        await expect(out, q).toContainText(re);
      }
    });
  }
  test('radial and bias results stay separate, with a cross reference', async ({ page }) => {
    await page.goto('en/'); await page.locator('[data-search-open]').click(); await page.locator('#search-panel [data-search] input').fill('7.50-16');
    const out = page.locator('#search-panel [data-search-out]'); await expect(out.locator('a[data-hit]').first()).toContainText('7.50-16');
    await expect(out.locator('.sr-also')).toContainText('7.50R16');
  });
  test('no match offers WhatsApp with the typed words', async ({ page }) => {
    await page.goto('en/'); await page.locator('[data-search-open]').click(); await page.locator('#search-panel [data-search] input').fill('zzz 99.9R99');
    const a = page.locator('#search-panel [data-search-out] a[data-wa]'); await expect(a).toBeVisible();
    await expect(page.locator('#search-panel [data-search-out]')).toContainText('Available on request');
    expect(wa(await a.getAttribute('href'))).toContain('zzz 99.9R99');
  });
  test('typed text is shown as text, never as markup', async ({ page }) => {
    await page.goto('en/'); await page.locator('[data-search-open]').click(); await page.locator('#search-panel [data-search] input').fill('<img src=x onerror=alert(1)>');
    await expect(page.locator('#search-panel [data-search-out] a[data-wa]')).toBeVisible();
    expect(await page.locator('#search-panel [data-search-out] img').count()).toBe(0);
  });
  test('header search opens on an inner page and works by keyboard', async ({ page }) => {
    await page.goto('en/products/'); await page.locator('[data-search-open]').click();
    const input = page.locator('#search-panel input'); await expect(input).toBeFocused();
    await input.fill('WA500'); await expect(page.locator('#search-panel a[data-hit]').first()).toBeVisible();
    await page.keyboard.press('ArrowDown'); await expect(page.locator('#search-panel a[data-hit]').first()).toBeFocused();
    await page.keyboard.press('Escape'); await expect(input).toBeHidden(); await expect(page.locator('[data-search-open]')).toBeFocused();
  });
});

test.describe('machine pages', () => {
  const REMARK = { en: 'Suggestion only. Check the equipment manual before ordering. CPH is not responsible for selections made from this page.', id: 'Hanya saran. Periksa buku manual unit sebelum memesan. CPH tidak bertanggung jawab atas pilihan yang dibuat dari halaman ini.', 'zh-cn': '仅供参考。订购前请查阅设备手册。对于依据本页面作出的选择，CPH 不承担责任。' };
  test('every machine page loads in every language with its remark', async ({ request }) => {
    for (const lang of LANGS) for (const m of M.machines) {
      const r = await request.get(`${lang}/machines/${m.slug}/`); expect(r.status(), m.slug).toBe(200);
      expect(await r.text(), `${lang} ${m.slug}`).toContain(REMARK[lang]);
    }
  });
  test('every machine has its own picture, on the list and on its page', async ({ page }) => {
    await page.goto('id/machines/'); await expect(page.locator('.mgrid-img img[src*="/vehicles/"]')).toHaveCount(M.machines.length);
    await expect(page.locator('.mgrid a[href*="car-suv"] img')).toHaveAttribute('src', /hilux/);
    for (const m of M.machines) {
      await page.goto(`en/machines/${m.slug}/`); const img = page.locator('.mp-pic:visible img').first();
      await expect.poll(() => img.evaluate((i) => i.naturalWidth), m.slug).toBeGreaterThan(0);
    }
  });
  test('machine, size and industry pages name no machine make', async ({ request }) => {
    const Z = require('../src/lib/sizes'); const MAKES = /\b(Komatsu|Caterpillar|Hitachi|SANY|Volvo|XCMG|Scania|Hino|Isuzu|Fuso|Mercedes|Toyota|Bomag|Zoomlion|Tadano|Epiroc|Sandvik|Sinotruk|Hamm|Dynapac|Mitsubishi|Suzuki|Daihatsu)\b/i;
    for (const lang of LANGS) for (const p of ['machines/', ...M.machines.map((m) => `machines/${m.slug}/`), ...Z.LIST.map((x) => Z.path(x)), 'industries/mining-construction/', 'industries/plants-power/', 'industries/transport-plantation/']) {
      const t = await (await request.get(`${lang}/${p}`)).text(); const main = t.slice(t.indexOf('<main'), t.indexOf('</main>')).replace(/ (src|srcset|data-src)="[^"]*"/g, '').replace(/ESDM[\s\S]*?<\/details>/g, '');
      const seen = decodeURIComponent(main.replace(/<section class="cs[\s\S]*?<\/section>/g, '').replace(/%(?![0-9A-F]{2})/g, '%25')).replace(/Caterpillar TO-4|Volvo VDS/g, ''); const hit = seen.match(MAKES);
      expect(hit && seen.slice(Math.max(0, hit.index - 60), hit.index + 40), `${lang}/${p}`).toBeNull();
    }
  });
  test('wheel loader: size changes tires, address and message', async ({ page }) => {
    const errors = watchErrors(page); await page.goto('en/machines/wheel-loader/');
    await expect(page.locator('[data-tires]:visible')).toContainText('MS405');
    let msg = wa(await page.locator('[data-list-wa]').first().getAttribute('href'));
    expect(msg).toContain('Ref: M-loader / 29.5R25 / EN'); expect(msg).toContain(REMARK.en); expect(msg).not.toMatch(/undefined|null/);
    await page.locator('[data-model="26-5r25"]').click();
    await expect(page.locator('[data-tires]:visible')).toContainText('26.5R25'); await expect(page.locator('[data-tires]:visible')).toContainText('Available on request');
    expect(page.url()).toContain('size=26-5r25');
    msg = wa(await page.locator('[data-list-wa]').first().getAttribute('href')); expect(msg).toContain('Ref: M-loader / 26.5R25 / EN');
    await page.reload(); await expect(page.locator('[data-model="26-5r25"]')).toHaveAttribute('aria-pressed', 'true');
    expect(errors).toEqual([]);
  });
  test('an unknown size in the address falls back to the first', async ({ page }) => {
    await page.goto('en/machines/wheel-loader/?size=nope'); await expect(page.locator('[data-model="29-5r25"]')).toHaveAttribute('aria-pressed', 'true');
  });
});

test.describe('home', () => {
  test('the company name shows beside the logo and leads the menu', async ({ page }) => {
    for (const [w, h] of [[1440, 900], [390, 844], [375, 700]]) for (const lang of LANGS) {
      await page.setViewportSize({ width: w, height: h }); await page.goto(`${lang}/products/`);
      await expect(page.locator('.hdr .logo-t b')).toBeVisible();
      // Nothing in the header may touch or leave the screen.
      const box = await page.evaluate(() => { const r = (q) => document.querySelector(q).getBoundingClientRect(); return { logo: r('.hdr .logo').right, act: r('.hdr-act').left, end: r('.hdr-act').right, w: innerWidth, lang: r('.hdr .lang li:last-child a').height }; });
      expect(box.logo, `${lang} ${w}`).toBeLessThanOrEqual(box.act); expect(box.end).toBeLessThanOrEqual(box.w); expect(box.lang).toBeLessThan(50);
    }
    await page.setViewportSize({ width: 1440, height: 900 }); await page.goto('en/');
    await expect(page.locator('.nav-link').first()).toContainText('About CPH');
    await page.goto('en/about/awards/'); expect(await page.locator('#awards .aw-card').count()).toBeGreaterThan(5);
  });
  test('home opens with the company, then what it sells; the tools sit on Resources', async ({ page }) => {
    await page.goto('en/'); await expect(page.locator('.hm-hero')).toContainText('PT Catur Putraharmonis');
    const order = await page.locator('.hm section').evaluateAll((e) => e.map((x) => x.getAttribute('aria-labelledby')));
    expect(order.slice(0, 2)).toEqual(['hero-h', 'story-h']); expect(await page.locator('[data-part], .tools3, main [data-search]').count()).toBe(0);
    await page.goto('en/resources/');
    const hrefs = await page.locator('.lx-a[aria-controls^="tool-"]').evaluateAll((e) => e.map((x) => x.getAttribute('href'))); expect(hrefs.length).toBe(3);
    for (const x of hrefs) expect((await page.request.get(x)).status(), x).toBe(200);
  });
  test('reduced motion gets the still tire, not the sequence', async ({ browser, baseURL }) => {
    const c = await browser.newContext({ baseURL, reducedMotion: 'reduce' }); const page = await c.newPage(); const seq = [];
    page.on('request', (r) => { if (/parts\/tire\/(d|m)\//.test(r.url())) seq.push(r.url()); });
    await page.goto('en/resources/inside-the-tire/'); await page.locator('[data-part]').scrollIntoViewIfNeeded(); await page.waitForTimeout(600);
    expect(seq).toEqual([]); await expect(page.locator('[data-part] img')).toBeVisible(); await c.close();
  });
  for (const w of [1440, 768, 390, 375]) test(`home and wheel loader do not overflow at ${w}px`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 850 });
    for (const lang of LANGS) for (const p of ['', 'machines/', 'machines/wheel-loader/', 'resources/inside-the-tire/', 'products/tires/size/7-50r16/', 'areas/morowali/']) { await page.goto(`${lang}/${p}`); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${lang}/${p}`).toBeLessThanOrEqual(0); }
  });
});

test.describe('size and area pages', () => {
  const Z = require('../src/lib/sizes');
  test('every size page lists exactly the products in that size, in every language', async ({ page, request }) => {
    for (const size of Z.LIST) {
      for (const lang of LANGS) expect((await request.get(`${lang}/${Z.path(size)}`)).status(), size).toBe(200);
      await page.goto(`en/${Z.path(size)}`); await expect(page.locator('h1')).toHaveText(`${size} Tires`);
      const hrefs = await page.locator('.sl-sz .sl-p').evaluateAll((e) => e.map((x) => x.getAttribute('href').split('/').slice(-2)[0]).sort());
      expect(hrefs, size).toEqual(M.tiresFor([size])[0].products.map((p) => p.slug).sort());
      const msg = wa(await page.locator('.md-act [data-wa]').getAttribute('href')); expect(msg).toContain(`Ref: T-${size} / EN`); expect(msg).not.toMatch(/undefined|null/);
    }
  });
  test('area pages show the address and an enquiry for that area', async ({ page }) => {
    for (const c of ['morowali', 'kendari', 'palu', 'makassar']) for (const lang of LANGS) {
      await page.goto(`${lang}/areas/${c}/`); await expect(page.locator('address').first()).toBeVisible();
      expect(wa(await page.locator('.md-act [data-wa]').getAttribute('href'))).toContain(`Ref: A-${c} / ${lang === 'zh-cn' ? 'ZH' : lang.toUpperCase()}`);
      await expect(page.locator('.lp-cats a')).toHaveCount(4);
    }
  });
  test('search leads to the size page', async ({ page }) => {
    await page.goto('en/'); await page.locator('[data-search-open]').click(); await page.locator('#search-panel [data-search] input').fill('29.5R25');
    await expect(page.locator('#search-panel a[data-hit]').first()).toHaveAttribute('href', /products\/tires\/size\/29-5r25\/$/);
  });
});
