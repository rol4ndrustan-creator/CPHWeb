# PT Catur Putraharmonis website (Phase 1 redesign)

A static, data-driven website in Bahasa Indonesia (default), English and Simplified Chinese. It is built with plain Node, needs no framework and runs on GitHub Pages. Every call to action opens WhatsApp (+62 811-4150-3957) with a prepared message for the visitor to review and send.

Live: https://rol4ndrustan-creator.github.io/CPHWeb/id/ (deployed from `claude/cph-v2`; see DEPLOYMENT_GUIDE.md)

```bash
npm ci                    # build, validation and test dependencies
npm run build             # validate data, build dist/ for base "/"
npm run build:preview     # build for GitHub Pages at /CPHWeb/v3/
PREFIX=/CPHWeb/v3 node serve.js   # serve that build at http://localhost:4173/CPHWeb/v3/
npm test                  # Playwright: functional, accessibility, overflow, links, screenshots
node scripts/registers.js # regenerate PRODUCT_SOURCE_REGISTER.csv and ASSET_REGISTER.csv
```

Build flags: `BASE` sets the sub-path, `INDEX=1` publishes an open robots.txt with the sitemap (production only), and `PHASE2=1` also builds the unfinished Phase 2 tools (local only; see PHASE_2_ROADMAP.md).

## Pages (96 per language, 288 in total)

| Section | Routes |
|---|---|
| Home | `/` |
| About | `about/`, `about/history/`, `about/network/`, `about/customers/` |
| Products | `products/` (all, filterable), `products/{tires,lubricants,grease,batteries}/`, 60 product pages `products/<category>/<slug>/` |
| Industries | `industries/` and 9 sector pages |
| Technical services | `services/` and 9 service pages |
| Resources | `resources/` and 4 guides |
| Contact | `contact/` (WhatsApp message builder, addresses) |

## Where things live

| Path | What |
|---|---|
| `data/*.json` | Products, brands, categories, industries, services, branches, coverage, clients, company facts, sources. See PRODUCT_DATA_SCHEMA.md |
| `data/i18n/site.json` | Site copy for this design, three languages (`s('home.h1a')`) |
| `data/i18n/ui.json`, `data/content/*.json` | Interface strings, page copy and guides (`t('catalog.title')`) |
| `data/schema/*.json` | JSON schemas; `scripts/validate.js` runs before every build |
| `src/pages/*.js` | Page generators: `home`, `products`, `about`, `sections` (industries, services, contact), `resources`; `tools` is Phase 2 |
| `src/lib/` | Layout shell, components, WhatsApp messages, i18n, map geometry |
| `src/assets/css/site.css` | The whole design system (DESIGN_SYSTEM.md) |
| `src/assets/js/site.js`, `catalog.js` | Motion, navigation, network map, contact builder; catalogue filters |
| `src/assets/vendor/` | GSAP + ScrollTrigger, Lenis |
| `scripts/assets/extract_catalog.py` | How product cut-outs and logos were taken from the catalogue PDF |
| `tests/` | Playwright suite |

## Documents

CPH_KNOWLEDGE_BASE.md (facts and their sources), DESIGN_SYSTEM.md, PRODUCT_DATA_SCHEMA.md, PRODUCT_SOURCE_REGISTER.csv, ASSET_REGISTER.csv, SEO_IMPLEMENTATION.md, QA_REPORT.md, DEPLOYMENT_GUIDE.md, PHASE_2_ROADMAP.md.

## Rules the code enforces

- No prices, carts, sign-ups or RFQ forms. Every enquiry goes to WhatsApp, and nothing is sent automatically.
- A product is shown only with `publish: "live"`. Held brands (currently Aeolus) appear nowhere in the public site.
- Each specification carries a source id, and `validate.js` rejects a spec without one.
- Customer logos are shown with a note naming their source; logo permissions are still to be confirmed (see QA_REPORT.md).
