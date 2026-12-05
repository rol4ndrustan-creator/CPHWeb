# PT Catur Putraharmonis website (V2)

Static, data-driven website in Bahasa Indonesia, English and Simplified Chinese. No framework; Node 20+.

```bash
npm ci                    # ajv for validation; Playwright and axe for tests
npm run build             # validate data, build dist/ for base "/"
npm run build:preview     # build for GitHub Pages at /CPHWeb/v2/
PREFIX=/CPHWeb/v2 node serve.js   # serve the preview build locally
npm test                  # Playwright: functional, accessibility, overflow, links, calculators
npm run test:visual       # screenshots of every template into test-results/screens/
node scripts/report.js    # regenerate docs/data-report.md
```

## Where things live

| Path | What |
|---|---|
| `data/products.json` | Product records: model, brand, group, facets for filters, verified specs (each with a source id), translations, image, data sheet |
| `data/equipment/models.json` | Equipment models and their documented requirements (tire size, oils), each with status and source ids |
| `data/equipment/manufacturers.json` | Equipment makers shown in the advisor |
| `data/compatibility.json` | Equipment requirement to product mappings with status (verified / potential / insufficient) and a translated reason |
| `data/sources.json` | Source register: every document behind a spec or requirement |
| `data/industries.json`, `data/services.json`, `data/branches.json`, `data/references.json`, `data/company.json`, `data/categories.json`, `data/brands.json` | Content records |
| `data/i18n/ui.json`, `data/content/*.json` | Interface strings, page copy and guides in three languages |
| `data/schema/*.json` | JSON schemas; `scripts/validate.js` also checks links between files and that every text has all three languages |
| `src/pages/*.js` | Page generators; `src/lib/` layout, components, WhatsApp links, i18n |
| `src/assets/js/` | Catalog filters, comparison, advisor, calculator formulas (`calc-core.js`) and UI |
| `tests/` | Playwright suite |
| `docs/` | Critique of v1, data report, sitemap and earlier notes |

## Maintaining the data

- **Add a product**: append a record to `data/products.json` (copy an existing one in the same category). Fill `label`, `applications`, `features` in `en`, `id`, `zh`. Put only confirmed values in `specs`, each with a `source` id that exists in `data/sources.json`. Leave anything unconfirmed out; the page says it is confirmed with the quotation. Run `npm run build`.
- **Add a photo**: save a WebP in `src/assets/img/p/` and set `image: {src, alt: {en,id,zh}}`. Use only photos of the actual product.
- **Add a source**: append to `data/sources.json` with `public: true` only for documents that may be linked on the site.
- **Add equipment**: append to `data/equipment/models.json` with each requirement's `status`: `verified-oem` (the maker's own document), `secondary` (dealer or listing), `conflicting`, or `missing`.
- **Map equipment to products**: append to `data/compatibility.json`. `verified` is refused by validation unless the equipment requirement is `verified-oem`; use it only once CPH confirms the product in that exact size or specification.
- **Add an industry, service or guide**: append to its JSON file; pages, menus, footer and sitemap update on the next build.

## Deployment

`.github/workflows/pages.yml` on branch `claude/cph-v2` builds the approved v1 site from the default branch at `/CPHWeb/` and this V2 at `/CPHWeb/v2/`, then deploys both. The `github-pages` environment allows deployments from `claude/sharp-dijkstra-ago4fe` and `claude/cph-v2` (Settings, Environments, github-pages, Deployment branches).

A push to the default branch runs its own workflow, which deploys only v1 and removes `/v2/` until `claude/cph-v2` is pushed again. When V2 is approved, merge it into the default branch and switch its base path from `/CPHWeb/v2/` to `/CPHWeb/`.
