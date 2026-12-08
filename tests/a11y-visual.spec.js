// Accessibility (axe-core) and screenshot capture of the main templates.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const fs = require('fs');
const { TEMPLATES } = require('./helpers');

test.describe('accessibility', () => {
  for (const p of TEMPLATES) {
    test(`axe: no serious or critical violations on /en/${p}`, async ({ page }) => {
      await page.goto(`en/${p}`);
      await page.waitForLoadState('networkidle');
      // Pages are short now, so reveal animations run in the first screen: check the settled state.
      await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running' || a.effect.getComputedTiming().endTime === Infinity), null, { timeout: 10000 }).catch(() => {});
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      const bad = r.violations.filter((v) => ['serious', 'critical'].includes(v.impact));
      fs.mkdirSync('test-results/axe', { recursive: true });
      fs.writeFileSync(`test-results/axe/${(p || 'home').replace(/\W+/g, '_')}.json`, JSON.stringify(r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help })), null, 1));
      expect(bad.map((v) => `${v.id} (${v.nodes.length}): ${v.help}`)).toEqual([]);
    });
  }
});

test.describe('screenshots @visual', () => {
  const shots = [['', 'home'], ['products/', 'catalog'], ['products/tires/', 'category'], ['products/tires/ms405/', 'product'], ['industries/', 'industry'], ['services/tires/', 'service'], ['resources/', 'resources'], ['about/', 'about'], ['about/history/', 'history'], ['about/network/', 'network'], ['about/customers/', 'customers'], ['contact/', 'contact']];
  for (const w of [1920, 1440, 1280, 768, 390, 360]) {
    test(`capture templates at ${w}px`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: w > 500 ? 900 : 844 });
      fs.mkdirSync('test-results/screens', { recursive: true });
      for (const [p, name] of shots) {
        for (const lang of name === 'home' ? ['id', 'en', 'zh-cn'] : ['en']) {
          await page.goto(`${lang}/${p}`);
          await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } window.scrollTo(0, 0); });
          await page.waitForLoadState('networkidle');
          await page.screenshot({ path: `test-results/screens/${name}-${lang}-${w}.png`, fullPage: true });
        }
      }
      expect(fs.readdirSync('test-results/screens').length).toBeGreaterThan(0);
    });
  }
});
