# PT Catur Putraharmonis (CPH) website

Static, data-driven corporate website. English mockup; Indonesian and Simplified Chinese follow after design approval.

```
npm run dev          # build review version and serve at http://localhost:4173/en/
npm run build        # review build: "To confirm" markers and pending items visible
npm run build:prod   # production build: pending/proposal items and markers removed
```

No dependencies (Node 18+). Output goes to `dist/`.

- `docs/sitemap-and-content.md`: sitemap, templates, content model, fact register, design direction
- `src/data/`: all content (products, categories, brands, industries, services, branches, references, awards)
- `src/pages/`: page generators; `src/lib/`: layout, components, escaping helper
- `src/assets/`: CSS, JS (menu, RFQ list, product finder, RFQ form, cost calculator), fonts, CPH photos

Add a product, brand, industry, service or branch by appending a record in `src/data/`; pages, filters and links are generated from it.

## Dunlop & Falken range (`/en/dunlop-falken/`)

Retail product-knowledge pages for the Dunlop and Falken tyres CPH sells to shops: an overview, one page per pattern, reading a tyre, technology, and fitment by car. Data lives in `src/data/retail/`:

- `stock.txt`: the stock list, one item per line exactly as in the stock system. Add or remove lines here. The build fails if a line matches no pattern, so a new pattern needs an entry in `patterns.js` first.
- `patterns.js`: per-pattern notes translated from the Dunlop and Falken catalogues (concept, tread, compound, construction, maker's test figures with their basis, catalogue page).
- `technology.js`: the technology glossary.
- `official.json`: sizes, load/speed ratings, inflated dimensions and the car models per size from dunlop.co.id (snapshot, December 2026).
