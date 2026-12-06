# QA report: Phase 1

**Build:** `BASE=/CPHWeb/v3/`, 288 pages (96 per language).

**Environment:** a Linux container with Chromium 1243, Playwright and Lighthouse 12.8.2, served locally by `serve.js`. All numbers below were measured; none were estimated by hand.

## Automated tests: 55 / 55 passing

`npx playwright test` (tests/site.spec.js, tests/a11y-visual.spec.js, tests/calc-core.spec.js):

| Area | What is checked |
|---|---|
| Rendering | Home in id/en/zh renders with one h1, correct `lang` and no console errors. All 17 templates return 200 with one h1 and no console errors. All assets and links use the base path. Images load |
| Publication rules | Phase 2 tool routes return 404 and nothing links to `/tools/`; exactly 5 facilities, no Ternate |
| Navigation | Mega menu opens on hover and closes with Escape. The mobile sheet opens, expands and closes with Escape. The skip link is the first tab stop and moves focus to main. The language switch keeps the page and its filters |
| Catalogue | Brand filter, search, empty state with a WhatsApp link, and clear. Industry filter from the URL. Mobile filter drawer. All 60 product pages return 200 in all 3 languages |
| WhatsApp | Every WhatsApp link uses +62 811-4150-3957 with a readable message. Product messages carry brand, model and page URL in the page language. The contact builder requires a need, then opens WhatsApp with the text (never sends) |
| Integrity | No broken internal links. No horizontal overflow on any template at 1920, 1440, 1280, 768, 390 or 360 px. With reduced motion, all content is visible |
| Accessibility | axe-core (WCAG 2.0 A/AA, 2.1 AA): **no serious or critical violations** on all 17 templates |
| Calculators (Phase 2 code) | Formula unit tests |

A full crawl of all 288 routes at 1440 and 390 px found no console errors, failed requests or broken images after the fixes below. Screenshots of 12 templates at all six widths are in `test-results/screens/` (84 files; not committed).

## Lighthouse (mobile = default simulated throttling; desktop = desktop preset)

| Page | Mode | Perf | A11y | Best pr. | SEO | LCP | CLS |
|---|---|---|---|---|---|---|---|
| id/ (home) | mobile | 81 | 100 | 100 | 100 | 4.6 s | 0.000 |
| id/ (home) | desktop | 94 | 100 | 96 | 100 | 1.6 s | 0.001 |
| id/products/tires/ | mobile | 85 | 100 | 96 | 100 | 4.1 s | 0.000 |
| id/products/tires/ | desktop | 99 | 100 | 96 | 100 | 0.9 s | 0.001 |
| id/products/tires/ms401/ | mobile | 87 | 100 | 100 | 100 | 3.8 s | 0.000 |
| id/products/tires/ms401/ | desktop | 100 | 100 | 100 | 100 | 0.8 s | 0.001 |
| id/about/network/ | mobile | 80 | 100 | 100 | 100 | 4.4 s | 0.000 |
| id/about/network/ | desktop | 98 | 100 | 100 | 100 | 1.1 s | 0.001 |
| en/industries/mining/ | mobile | 81 | 98* | 100 | 100 | 4.5 s | 0.000 |
| en/industries/mining/ | desktop | 100 | 98* | 100 | 100 | 0.8 s | 0.001 |
| zh-cn/ (home) | mobile | 77 | 100 | 100 | 100 | 5.4 s | 0.000 |
| zh-cn/ (home) | desktop | 94 | 100 | 96 | 100 | 1.6 s | 0.000 |
| id/contact/ | mobile | 89 | 100 | 100 | 100 | 3.7 s | 0.000 |
| id/contact/ | desktop | 100 | 100 | 100 | 100 | 0.8 s | 0.001 |

\* The heading-order issue behind the 98 was fixed after this run (an `h3` that followed the `h1` directly is now an `h2`); not re-measured.

### Against the targets (Performance 90, Accessibility 95, Best Practices 95, SEO 95)

- **Accessibility, Best Practices, SEO:** met on every page measured.
- **Performance, desktop:** met (94–100).
- **Performance, mobile: not met** under simulated throttling (77–89).
  - The same build measured with real DevTools throttling scored 90 for the home page (FCP 2.6 s, LCP 2.7 s) and 83 for the tyre category. Simulated scores vary by ±5 between runs in this container.
  - The remaining cost is the weight of a photo-led design on a slow 4G profile: the hero photo, the display font (80 KB variable Saira) and about 130 KB of GSAP, ScrollTrigger and Lenis.
  - Likely next steps: load the motion libraries only on pages that use them, and serve a smaller hero image under 600 px wide.
- **Best Practices 96:** caused by `image-size-responsive`. The MS401 cut-out (232 × 174 px in the catalogue) is shown larger than its native size in the home and tyre heroes. Higher-resolution product images from the brands would remove this.

## Visual review

**Cycle 1** (1440 and 390 px, all main templates). Found and fixed:

- Section and CTA headings touched the screen edge: section padding was overriding the page gutter.
- The catalogue count showed "0": its attribute clashed with the home count-up.
- The category hero cut-out never appeared: a clipped element is never seen by IntersectionObserver.
- The network map's land shapes spilled over the branch list.
- Product cut-outs covered headings on industry pages.
- Morowali's two-photo facility card left a hole.
- Product cards stacked one per row on phones (now two per row).
- Chapter images overlapped text on phones.
- The floating WhatsApp button covered the hero figures.
- 3 px overflow on the history page and the 360 px catalogue.
- The footer repeated its tagline.

**Cycle 2** (1920, 1280, 768 and 360 px plus the Chinese home). Confirmed those fixes and found:

- Mobile LCP was held by JavaScript-driven entrance animations. Moved them to CSS.
- Fonts were render-blocking from Google. Now self-hosted, preloaded and subset.
- Phones downloaded 1600 px photos. 800 px variants are now chosen through `srcset`.
- The logo PNG was 73 KB. Now a 22 KB WebP.

Contrast fixes from axe (footer, filter counts, breadcrumbs, dark-panel text) and the map SVG role are also in.

## Open items needing the owner

| Item | Why it matters | Where |
|---|---|---|
| Customer logo permissions (45 logos) | The brief allows logos only where permitted. They are shown with a source note; remove any not cleared | `data/clients.json`, About → Customers, home |
| Morowali opening year: profile says 2026, earlier data said 2025 | Timeline accuracy | `data/company.json` → `timelineNote` |
| Mandarin-speaking salesperson | Chinese pages have no named contact yet | `data/company.json` → `mandarinContact` |
| Registered legal spelling (Catur Putraharmonis / Catur Putra Harmonis) | Footer and structured data | `data/company.json` |
| Brand scope: Mobil territory, Michelin and Maxima product families; Aeolus kept on hold | No authorised-distributor claims are made; Aeolus hidden | `data/brands.json` |
| Palu warehouse area | Not shown until stated | `data/branches.json` |
| Exact map coordinates | Pins are at city level; directions search by address | `data/branches.json` |
| Tyre size tables | Sizes are shown only for 3 (held) products; the catalogue tables are images and no OCR was available | `data/products.json` → `sizes` |
| High-resolution product images | Cut-outs are 300–400 px at source | `src/assets/img/products/` |

## Limits of this QA

- **Reference sites not visited:** Rimac, DJI Enterprise, Einride, Figure and Anduril were blocked by the build environment's network policy, so the design follows their known patterns rather than a fresh review.
- **No physical devices:** only Chromium was tested; Safari and Firefox were not. Real-device checks on iOS Safari and a mid-range Android phone are recommended before launch.
