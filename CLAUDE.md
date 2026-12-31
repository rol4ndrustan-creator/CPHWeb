<!-- BEGIN:handover-brief -->
# Project brief: PT Catur Putraharmonis (CPH) website

Repo: `rol4ndrustan-creator/CPHWeb` (public)
Live: https://rol4ndrustan-creator.github.io/CPHWeb/id/ (also `/en/`, `/zh-cn/`)

## What it is

Corporate and catalogue site for PT Catur Putraharmonis, a Makassar distributor (since 1972, Bengkel Mahaputra) of tires and lubricants first, grease and batteries second, plus technical services (tire management, Mobil Lubricant Analysis, PES, TLM, plant studies, training, field support). Audience: procurement, maintenance and fleet managers at mines, smelters, nickel parks, logistics, construction, plants, ports and plantations in Sulawesi and Eastern Indonesia, including Chinese-speaking buyers.

## Branches (important)

| Branch | Role |
|---|---|
| `claude/bold-keller-gf3rop` | **Source of the live site.** All work starts from here. |
| `claude/cph-v2` | **Deploy branch.** Holds `DEPLOY_SOURCE` (one commit hash) and the Pages workflow. |
| `claude/sharp-dijkstra-ago4fe`, `claude/laughing-lovelace-2ackhb` | Older v1 work and session branches. Not live. |

The repo's default branch (`claude/sharp-dijkstra-ago4fe`) is NOT the live source. A new session must check out `claude/bold-keller-gf3rop` first.

## Deploy (only when Roland says "deploy")

1. Push the finished commit to `claude/bold-keller-gf3rop` (fast-forward).
2. On `claude/cph-v2`, write that full commit hash into `DEPLOY_SOURCE`, commit "Deploy <hash>", push.
3. The "Deploy site to GitHub Pages" workflow builds that commit with `BASE=/CPHWeb/ INDEX=1` and publishes it. Watch the run until `completed success`.
Rollback = write an older hash into `DEPLOY_SOURCE`. Details: `DEPLOYMENT_GUIDE.md`.

## Stack and commands

Plain Node static generator, no framework. Three languages: Bahasa Indonesia (default), English, Simplified Chinese.

```bash
npm ci --ignore-scripts
BASE=/CPHWeb/ node build.js                 # validates data/, builds dist/
PREFIX=/CPHWeb PORT=4175 node serve.js      # http://localhost:4175/CPHWeb/id/
npx playwright test --trace off             # 128 tests: templates, links, WhatsApp, overflow, axe
```

A local preview without the right `BASE`/`PREFIX` pair loads without CSS. Always build and serve with matching paths.

## Where things live

- `data/*.json`: products, brands, industries, industry groups, services, service groups, branches, photos (stock credits in `data/photos.json`).
- `data/i18n/site.json`, `data/i18n/ui.json`, `data/content/*.json`: all copy, three languages.
- `src/pages/*.js`: page generators (`home`, `products`, `about`, `business`, `sections`, `resources`).
- `src/lib/layout.js`: header, mega menus, footer. `src/lib/titlecase.js`: build-time Title Case for h1–h4 and `class="tc"` elements (EN/ID minor-word lists; Chinese untouched). Fix heading case there, not by editing every string.
- **Machines-first design (2026-12-29, supersedes the menu, hero and type rules below).** Spec and plan in `docs/superpowers/`. Site search is in the header. 16 machine pages at `machines/<slug>/` from `data/machines.json` (generator `src/pages/machines.js`, tire matching `src/lib/machines.js`, labelled photo `src/lib/machineview.js`). Sizes we do not carry show "Available on request" with no brand. Every machine page and message carries the suggestion-only remark. `confidence` in the data is internal: never publish it. Styles in `src/assets/css/machines.css`, browser code in `src/assets/js/machines.js`.
- **Company first (Roland, 2026-12-30): the brand must be easy to find and the pages must not feel bulky.** Homepage order: company name over its own warehouse photo, who CPH is, products and brands, network, customers, awards, industries and services in one block, contact. No machine photo in the hero, no tools or search box on the homepage. Company name sits beside the logo in the header. Menu (Roland, 2026-12-30, latest decision, replaces the eight headings): five headings, About CPH · Products · Industries · Services · Shops & Workshop, each opening one short list of at most six links (`MENU` in `layout.js`, shared by desktop and phone; full menu from 1240px). For Shops and Bengkel Mahaputra keep their own heading inside the last list. Resources and Contact are in the footer; languages sit behind one button (`langMenu`). Award lists and trophies live on `about/awards/`, not on the overview. New 3D or interactive features get their own page and a card on `resources/` (`tools()` in `src/pages/resources.js`), never a homepage section or a top menu item.
- Compact pages (2026-12-30): page heads hold breadcrumb, title and one line only (no WhatsApp button, no product picture; the category text and packs sit below the list, `catShort` / `catIntro`). Lead with what CPH sells; put the rest in `C.fold` or `<details class="more">`. A link such as `#tool` opens its fold (`openFold` in `site.js`). Industry panels: problem, WhatsApp, products, then folds. Awards: newest three per brand first. Do not repeat the awards block on other company pages.
- Page length (2026-12-30): product lists open with 10 rows on phones, 24 on desktop, then "Show all" (`catalog.js`). Detail that repeats goes into `C.fold`. On phones the footer shows About and Products only. English pages say "tire": `src/lib/ustire.js` changes "tyre" in visible text at build time (links and company names keep theirs).
- Search landing pages (2026-12-30), generator `src/pages/landing.js`: 12 tire sizes at `products/tires/size/<size>/` (list in `src/lib/sizes.js`; add a size there only if a live product has it, `validate.js` checks) and four areas at `areas/<city>/`. Plain pages: products, machines, address, WhatsApp. No stock or delivery-time claims.
- Links inside WhatsApp messages use `ctx.pubBase()`: the github.io address until the company domain serves this site, then build with `PUB=https://…/`.
- Search words and language clean-up (2026-12-30): search titles and descriptions are in `data/seo.json` (`src/lib/seo.js`), see `SEO_IMPLEMENTATION.md`. `src/lib/localtext.js` is the last build pass: Chinese full-width punctuation and city names, Indonesian months, English/Chinese for Indonesian words in the parts lists. House terms: tire, catalogue, programme (en); pelek, sintetis, pikap (id); 黏度, 蓄电池, 汽修厂 (zh).
- Compact pages, step 1 (Roland, 2026-12-31; spec in `docs/superpowers/specs/2026-12-31-compact-pages-design.md`, styles in `src/assets/css/compact.css`): each page shows its content its own way, detail changes in place, no sideways sliding of content. Only customer logos and awards move by themselves. Home = tile mosaic (`home.js`; replaces the homepage order above). Network = the map is the page (`[data-nx]` in `site.js`, `#fac-<city>` opens a city). Services = cards, table of six projections (never call them results) and five buttons that open `#field #act #deliv #pub #calc` (`[data-sx]`, `[data-mr]`). Contact bar and footer are slim on every page. Next: About, Industries, Products, Awards, Bengkel Mahaputra, Resources.
- Industry stage (2026-12-30, Roland found the compact industry pages too plain): every industry tab opens with a dark stage beside the text, `src/lib/stage.js` (scenes per industry in `SCENES`), browser code at the end of `machines.js`. Photo scenes reuse `machineview.photo()` with product thumbnails; 3D scenes (turbine, gearbox, OTR tire) are frame sequences in `src/assets/img/parts/<model>/{d,m}`, rendered by `tools/plant/plant.py`; dot positions in `data/stage-points.json`. Scenes advance until the visitor acts, with a pause button; still picture under reduced motion. Lead with machines whose tires CPH carries. Brand spelling: Incoe and Maxam, never capitals.
- No machine makes (Roland, 2026-12-31): machine, size and industry pages, search results and WhatsApp messages say "Wheel loader", never Komatsu or Caterpillar. The picker offers tire sizes (`?size=`), built by `choices()` in `src/lib/machines.js`; makes and models stay in `data/machines.json` (`m.known`) for sizes, pictures and hidden search words. Product brands CPH sells stay. Exceptions: oil specifications (Caterpillar TO-4, Volvo VDS), battery and car lookups by vehicle, published case results, photo credits.
- Machine pictures (2026-12-30): a machine without a photo of its own models uses `pic` in `data/machines.json` (reference picture with its real name; `drawn` = our own illustration). Pictures supplied by Roland are manufacturer product pictures, credited © in `data/photos.json`; permission is still to be confirmed. The nickel smelter picture is our own render (`tools/smelter/kiln.py`, Blender).
- Older top menu (2026-12-08, replaced by "Company first" above): Tentang (incl. Referensi) · Produk (industrial) · Industri & Layanan (one menu) · Untuk Toko (four category columns only: Ban, Oli, Aki, Suku cadang, from `src/pages/retail/catalog.js`) · Bengkel Mahaputra (own item, `about/workshop/`, section `workshop`) · Kontak, plus one "Cari per mobil" button in the header (shown from 1280px; the mobile sheet has it too). Avoid adding more links to the finder or the knowledge course: one entry point each.
- Shop product photos (2026-12-08): clean single-product cut-outs on a transparent background live in `src/assets/img/retail/cards/<same path>`; `C.img()` swaps them in automatically wherever the original `retail/...` image is used. Add a cut-out there to replace a photo.
- Shop brand lines share one layout (2026-12-08): `lineCatalog()` in `src/pages/retail/common.js` = the products/ arrangement (dark head with cut-out, line tabs, filters left, search, `.pc` card grid, `catalog.js`). Detail pages share `detailHead()` (kicker, name, WhatsApp, picture, facts strip). Extras (Dunlop needs selector, Mobil gearbox/test photos, battery CCA and maker facts) sit in `extraFold()` below the grid. Dunlop's per-car fitment page was dropped: the car finder covers it. The shop hub `about/retail/` lists the categories and one "Panduan produk" row (reading a tyre, tyre technology, know your oil, know your battery), also shown on Resources. Compact type and spacing tokens are at the end of `site.css`. Before the revamp the menu had "Kemitraan" (Partnership): Pasokan untuk toko (`about/retail/`), Bengkel Mahaputra (`about/workshop/`), and the brand guides. Photo credits for Wikimedia photos are at `resources/photo-credits/`, linked in the footer (CC licences need the credit; do not remove it).
- `data/retail/` + `src/pages/retail/`: toko brand guides under `about/retail/<line>/`. Photos from dunlop.co.id in `src/assets/img/retail/` (map in `data/retail/dunlop-falken/images.json`). `data/retail/lines.json` is the registry (only `publish: "live"` lines build; Hankook & Laufen is `planned`). `kind` picks the generator (`tires`, `lubricants`, `batteries`, `parts`). Steps in `data/retail/README.md`.
- Michelin line `about/retail/michelin/` (2026-12-08, kind `tyrecat`, same generator as Hankook; line texts, uses, hero and sources come from the data's `TEXT`, `USES`, `HERO`, `SOURCES`). Data in `data/retail/michelin/`: `stock-2w.txt` (from the Michelin 2W shop price list, prices and sourcing columns removed: never publish them), `stock-4w.txt` (Agilis 3, XCD2), `patterns.js` (text from michelin.co.id, condensed; no footnoted percentages), `michelin-web.json` (sizes with load/speed and front/rear from michelin.co.id). Photos in `src/assets/img/retail/michelin/`. City Grip Saver, City Grip Pro, Pilot Road 4 and Road 5 have no michelin.co.id page: name and sizes only. Van patterns join the car finder.
- Knowledge accuracy (2026-12-08): every fact on the knowledge chapters and guides must come from a brand source on file or a published standard (ETRTO/JATMA, SAE/API, JIS). Advice that is CPH's own (the Dunlop needs selector) is labelled as such. No pass/fail threshold on the size calculator.
- Shop mega menu ends with a slim "Pengetahuan produk" column (four chapters). Guide tabs under a line (reading a tyre, technology, know your oil) use the line catalogue's dark head (`guideHead` in `common.js`), no course bar.
- Mobil line (`about/retail/mobil-1/`): data in `data/retail/mobil-1/` (`products.js` 19 products with slide numbers, `cars.js` Mobil's per-car table from slides 33/35/36), generator `src/pages/retail/lubricants.js` (overview with filter, compare slider, gearbox tabs; product pages; `know-your-oil/`). Source `src-mobil-4w-2026` (internal deck, not public). Slides and bottle cut-outs in `src/assets/img/retail/mobil-1/`.
- Hankook & Laufenn line `about/retail/hankook-laufenn/` (kind `tyrecat`, generator `src/pages/retail/tyrecat.js`: compact overview with size search and use/brand filters, one short page per pattern). Data in `data/retail/hankook-laufenn/`: `hankook-stock.txt` / `laufenn-stock.txt` (CPH stock, size + pattern code), `patterns.js` (names, use, text only where a source has it), Laufenn load/speed from laufenn.com. Hankook photos are not on file yet (brand plate shown); Laufenn photos in `src/assets/img/retail/hankook-laufenn/`.
- Product knowledge (2026-12-08): `src/pages/knowledge.js` builds `resources/` (hub) and four chapters `resources/tyres|oil|battery|parts/`, each with the same five steps (fungsi, baca kode, pilih, rawat & ganti, belajar lebih dalam) and a tap-to-decode code. The sticky course bar (`knNav`) also sits on the deep guides (reading-a-tyre, technology, know-your-oil, battery-guide) via `DEEP`. Facts come from the brand guides; keep it that way.
- Finder tabs (2026-12-08): the find-by-car page has tabs Per mobil · Ukuran ban (width → ratio → rim drop-downs over every stocked size) · Oli (fuel + viscosity) · Aki (JIS code, old NS names included); `?tab=size|oil|battery`. Code in `finder.js` `searchTabs()` and `retail.js`.
- Bengkel Mahaputra page: service tiles (tick the service in the WhatsApp planner) and compact branch cards come first; story, reasons and featured products are folded (`C.fold`).
- Finder result (2026-12-09): one card per car with four tiles (Oli grade, Ban first size, Aki standard type, Suku cadang count); a tile switches the single panel below (height eases, panel slides in, red bar follows the tile). Tyre panel shows one factory size at a time (size pills). Code `render()` in `retail.js`, styles `.fk*` in `site.css`.
- Car finder: its own page `about/retail/find-by-car/` (search with suggestions, or make → model dropdowns). Other pages only show `finder.launcher()`, a small search bar that opens it (`?q=` / `?car=Make|Model`). `src/pages/retail/finder.js` joins Mobil's car table with Dunlop fitment, then lists every tyre we stock (Dunlop, Falken, Hankook, Laufenn) in the car's factory sizes (`ts` map), one per brand first (`TYRE_ALIAS` in `cars.js` for spelling differences). Browser code in `src/assets/js/retail.js`. Built only when both Mobil and Dunlop lines are live.
- Languages (2026-12-08): every text has id, en and zh. Dunlop/Falken Chinese lives in `data/retail/dunlop-falken/i18n.zh.js` (same keys and list lengths as `i18n.id.js`). Check for gaps with `I18N_AUDIT=/tmp/i18n.tsv BASE=/CPHWeb/ node build.js`: it logs every text that falls back to English (empty file = none). Shop source titles have `titleL` (id, zh) in `data/sources.json`.
- Dunlop/Falken leaflet data in `data/retail/dunlop-falken/leaflet.js`: performance radar per pattern (vs its predecessor = 100), feature → function → benefit, vehicle uses, Grandtrek ST/AT/MT scale. Pattern pages show them in "Dari brosur". Range page has the animated "Pilih sesuai kebutuhan" selector; reading-a-tyre has the sidewall decoder and load/speed lookups; technology has the tyre anatomy (layers lift out).
- Battery lines `about/retail/gs-astra/` and `about/retail/incoe/` (generator `src/pages/retail/batteries.js`: range = `lineCatalog` with one card per battery type code, filters Kendaraan / Keluarga / Kapasitas and "Cocok untuk" car models, plus the comparison fold; one page per family with a type explorer drawn to scale; by-vehicle = cards with segment buttons (mobil, komersial, motor), make chips, search, product thumbnails, 24 per page, `?g=&m=&q=`, code `[data-bv]` in `retail.js`. The maker history/certificate fold was removed 2026-12-09; `FACTS` data is kept but not shown) and the shared guide `about/retail/battery-guide/` (`battery-guide.js`: JIS code decoder, sizes and terminals, types compared, fitting order, charging, care, safety, catalogue pages). Data in `data/retail/gs-astra/`, `data/retail/incoe/`, type codes in `data/retail/batteries/types.js`. Sources: GS Astra catalogue 2020, INCOE catalogue 2019.
- Industrial battery sizes (2026-12-09): `products/batteries/` shows one card per truck / heavy-equipment size (JIS D26 truck sizes, D31, E41, F51, G51, H52 = N50Z to N200, DIN 100 Ah and up), not every battery size, then the six series cards. One page per size `products/batteries/<size>/` (e.g. `145g51/`, `din-670-18/`): versions table (GS Astra and INCOE series, Ah, CCA, RC, kg, size) and the units from the GS catalogue's commercial list. Generator `src/pages/hdbatteries.js` reads the shop battery data; car and motorcycle sizes stay on the shop pages.
- Aspira line `about/retail/aspira/` (generator `src/pages/retail/parts.js`: 8 group pages with searchable vehicle / OE / Aspira number tables, battery page). Data in `data/retail/aspira/` from the Aspira price list (`src-aspira-pl-2026`, not public): never publish its prices or box quantities.
- The car finder ("Cari per mobil") also returns the GS Astra / INCOE battery rows and Aspira parts for the car (see `data/retail/README.md`).
- Dunlop/Falken catalogue pages (leaflet scans) in `src/assets/img/retail/dunlop-falken/sheet/`, mapped per pattern in `images.json` `sheets`; shown with a zoom viewer.
- Videos (2026-12-30): six films (company, mining, smelter, bus and truck, shops, services) are built from `tools/video/` (text in `films.js`, steps in its README). MP4 files are not in the repo.
- `src/lib/indgroups.js` / `svcgroups.js`: groups plus the shared icon map per industry and service.
- `src/assets/css/site.css`: the whole design system. `src/assets/js/site.js`: menus, motion, map.
- Docs: `PRODUCT.md`, `DESIGN_SYSTEM.md`, `CPH_KNOWLEDGE_BASE.md`, `PRODUCT_DATA_SCHEMA.md`, `DEPLOYMENT_GUIDE.md`, `QA_REPORT.md`, `SEO_IMPLEMENTATION.md`, `PHASE_2_ROADMAP.md`.

## Rules that do not bend

- Every call to action opens WhatsApp +62 811-4150-3957 with a prepared message. No prices, carts, forms that send automatically, or stock claims.
- Only products with `publish: "live"` appear. Every spec needs a source id (`scripts/validate.js` enforces it).
- Nothing invented: products, approvals, customers, savings.
- Design "Industrial Precision": near-black and cool pale grey, CPH red #C8102E for actions, WhatsApp green #0E7A3F, Archivo + IBM Plex Mono for sizes, 4–6px corners, real machine and CPH photos.
- Headings Title Case (handled by `titlecase.js`); sub-lines and descriptions sentence case.

## State at handover (2026-12-07)

Live commit `d2ceef1`. Recent work:
- Title Case on all headings (build step).
- Home industries block uses industry photos (quarry, smelter, port) instead of warehouse shots.
- Mega menus: hover bug fixed (closing one menu no longer closes the next); Products menu lists top brands instead of repeating the categories; Industries and Services menus have an icon per item and a photo that follows the hovered column; menu content keeps the page gutter.

Open items: customer logo permissions, optional custom domain (`www.catur-putraharmonis.com`, steps in DEPLOYMENT_GUIDE.md), Phase 2 tools (unpublished, `PHASE2=1`). The industry and service page heads (`C.pageHead`) still use warehouse photos as background; Roland may want those changed next.
<!-- END:handover-brief -->
