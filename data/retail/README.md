# Retail (toko) brand guides

Product-knowledge pages for shop customers, under `about/retail/<line>/`. One folder per brand line.

- `lines.json` lists every line. Only `"publish": "live"` lines are built and shown on the toko page; `planned` lines are placeholders for the order of work.
- `kind` picks the page generator in `src/pages/retail/<kind>.js`. `tires` exists. Add `lubricants`, `batteries` or `parts` when the first line of that kind goes live; reuse `src/pages/retail/common.js` for the page head, tabs, sources and WhatsApp buttons.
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
