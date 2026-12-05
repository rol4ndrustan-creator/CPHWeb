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
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      const bad = r.violations.filter((v) => ['serious', 'critical'].includes(v.impact));
      fs.mkdirSync('test-results/axe', { recursive: true });
      fs.writeFileSync(`test-results/axe/${(p || 'home').replace(/\W+/g, '_')}.json`, JSON.stringify(r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help })), null, 1));
      expect(bad.map((v) => `${v.id} (${v.nodes.length}): ${v.help}`)).toEqual([]);
    });
  }
});

test.describe('screenshots @visual', () => {
  const shots = [['', 'home'], ['products/', 'catalog'], ['products/tires/ms401/', 'product'], ['tools/compare/?ids=tires/ms401,tires/ah51,tires/cl728', 'compare'], ['tools/advisor/?tab=industry&industry=mining', 'advisor'], ['tools/tire-cost/', 'tire-calculator'], ['industries/mining/', 'industry'], ['solutions/tire-management/', 'service'], ['resources/', 'resources'], ['about/', 'about'], ['contact/', 'contact']];
  for (const w of [1440, 390]) {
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
