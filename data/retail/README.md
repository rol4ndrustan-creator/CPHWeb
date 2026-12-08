# Retail (toko) brand guides

Product-knowledge pages for shop customers, under `about/retail/<line>/`. One folder per brand line.

- `lines.json` lists every line. Only `"publish": "live"` lines are built and shown on the toko page; `planned` lines are placeholders for the order of work.
- `kind` picks the page generator in `src/pages/retail/<kind>.js`: `tires`, `lubricants`, `batteries`, `parts`. Reuse `src/pages/retail/common.js` for the page head, tabs, sources and WhatsApp buttons.
- `brands` must be slugs from `data/brands.json`.
- A line folder holds its data and an `index.js` that loads it. `scripts/validate.js` loads every live line, so a stock line that matches no pattern stops the build.

## Adding a brand line

1. Add the entry to `lines.json` with `"publish": "planned"`.
2. Create `data/retail/<slug>/` with the stock list and the product notes, each with a source id from `data/sources.json`.
3. For a new `kind`, write `src/pages/retail/<kind>.js` exporting `(line, data) => pages[]`.
4. Set `"publish": "live"`, build, run the tests.

## dunlop-falken

- `stock.txt`: the CPH stock list, verbatim. A listing is not a stock promise; the pages say “sizes we supply” and send availability questions to WhatsApp.
- `patterns.js`: one entry per pattern (English), with the catalogue it comes from (`source.doc`, mapped to a source id in `index.js`).
- `i18n.id.js`: Bahasa Indonesia for the same fields. Chinese pages fall back to English for pattern notes and say so.
- `technology.js`: compound, construction and tread terms.
- `images.json`: tyre cut-out and vehicle scene per pattern, from dunlop.co.id (shared banners stored once). `lines.json` `photo` and `showcase` feed the card on the toko page.
- `official.json`: dunlop.co.id size tables (load index, speed symbol, rim width, inflated dimensions) and vehicle models per size.

## Batteries: gs-astra, incoe (kind `batteries`)

- `index.js`: `FAMILIES`, one per catalogue section, with the spec table copied row by row (`rows`, parsed by `batteries/types.js` `parseRows` with the column order `cols` as printed), the features (translated from the same page), picture and catalogue page. INCOE sections with a second table keep it in `mf`, `premium` or `traction`.
- `apps.json`: the catalogue's vehicle list (GS: `cars`, `commercial`, `moto`; INCOE: `cars`), read from the PDF.
- `../batteries/types.js`: `key()` gives one spelling per type (old JIS NS40ZL = new JIS 36B20L, from the pairs printed in the tables), `decode()` reads a JIS code. Shared by both lines, the guide and the finder.
- One shared guide, `about/retail/battery-guide/` (`src/pages/retail/battery-guide.js`), built when any battery line is live. Its text and catalogue pages come from GS Astra pages 25 to 30 and INCOE pages 7, 38 and 39 (`src/assets/img/retail/battery-guide/`).

## aspira (kind `parts`)

- Source: the Aspira price list for CPH (`src-aspira-pl-2026`, not public). Only vehicle, OE number, Aspira number, battery capacity and the poster feature lists are used. Prices and box quantities are never copied; a test checks the pages for prices.
- `parts.json`: one row per part line (`c` category, `k` make, `m` vehicle text as printed, `o` OE number, `s` Aspira number, `g` subgroup for tyres).
- `index.js`: `CATS` (name and a plain description), `GROUPS` (one page each, with posters and feature lists), `BAT` (battery types, transcribed from the price list), `BAT_RANGES`, `BAT_FEATURES`.

## Find by car

`src/pages/retail/finder.js` joins Mobil's car table with Dunlop fitment, then adds the GS Astra and INCOE battery rows and the Aspira part rows whose vehicle text names the car's model word (`modelWord`). Each row keeps its own model text and years, so the shop sees which version a row is for. Battery-list cars that neither Mobil nor Dunlop names are added as cars of their own.

## Hankook & Laufenn (kind `tyrecat`)

- Stock: `data/retail/hankook-laufenn/hankook-stock.txt` and `laufenn-stock.txt`, one line per size: `size<TAB>pattern code`. A new code must be added to `patterns.js` first, or the build stops.
- `patterns.js`: name, `use` (car, suv, 4x4, van), and `tag`/`pts`/`bars` only when a source has them (Hankook Indonesia site, Hankook US catalogue for type labels, Laufenn Indonesia site). Leave them out rather than write them.
- Cars per pattern come from the Dunlop fitment list by size (`carsFor`), so the pages and the finder use one car database.
- Photos: Laufenn side view `lXXX.webp` and cut-away `lXXX-cut.webp`. Hankook photos still to be added (set `img` in patterns.js when they are).

### Hankook photos (2026-12-08)
`src/assets/img/retail/hankook-laufenn/hk-<code>.webp`, from hankooktire.com product pages (URLs in Roland's image manifest), trimmed and saved at 640 px. `index.js` picks the file by the pattern's first code. Only manufacturer photos are used. H724, IK41A, RH06, RT03 and RT01 had only retailer photos in the manifest, so they keep the brand plate until Hankook or the principal supplies an image.
