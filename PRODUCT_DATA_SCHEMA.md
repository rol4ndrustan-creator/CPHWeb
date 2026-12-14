# Product data schema

Products live in `data/products.json` (one array) and are validated against `data/schema/product.schema.json` before every build (`scripts/validate.js`). The validator also checks:

- references between files (brand, category, group, industry and source ids exist);
- that every translated field has `en`, `id` and `zh`.

## Record

```jsonc
{
  "id": "tires/ms401",              // <category>/<slug>, unique
  "slug": "ms401",                  // URL segment: /products/tires/ms401/
  "category": "tires",              // tires | lubricants | grease | batteries (data/categories.json)
  "group": "otr",                   // a group key of that category, e.g. tbr-longhaul, hydraulic
  "brand": "maxam",                 // slug in data/brands.json
  "model": "MS401",                 // as printed in the catalogue
  "publish": "live",                // live = on the site; hold = kept in data, never rendered
  "industries": ["mining"],         // slugs in data/industries.json; drive industry pages and filters
  "label":        { "en": "…", "id": "…", "zh": "…" },   // one-line use
  "applications": { "en": ["…"], "id": ["…"], "zh": ["…"] },
  "features":     { "en": ["…"], "id": ["…"], "zh": ["…"] },
  "facets": { "construction": "otr", "terrain": "offroad", "vehicle": "haul-loader" },   // filter values (keys below)
  "specs": [ { "key": "construction", "value": "otr", "source": "src-cph-catalog" } ],
  "sizes": null,                    // array of size strings when the source lists them
  "withheld": false,                // true: some catalogue claims held back pending a current document
  "tds": "src-mobil-dte10excel",    // manufacturer data sheet (source id) or null
  "image": { "src": "products/tires/ms401.webp", "source": "src-cph-catalog", "alt": null },
  "source": { "id": "src-cph-catalog", "page": "22, 24" },
  "internal": { "claims": [], "note": null }   // never rendered
}
```

## Rules

1. **Every spec has a source.** `specs[].source` must name a record in `data/sources.json`. A value without a document is not published.
2. **Spec values are codes where possible** (`tbr`, `hydraulic`, `lithium-complex`). Their labels come from `data/i18n/ui.json` (`v.<code>`), so all three languages stay consistent. Free text such as `ISO VG 15, 22, 32` is shown as written.
3. **Facets** feed the catalogue filters. A filter appears only when it has two or more values and covers at least half the products in view, so filters never look empty. Facet keys by category:

   | Category | Facet keys |
   |---|---|
   | tires | `construction`, `terrain`, `vehicle` |
   | lubricants | `type`, `viscosity`, `base` |
   | grease | `type`, `thickener` |
   | batteries | `series` |

   Brand and industry filters come from `brand` and `industries`.
4. **Images** are catalogue cut-outs saved as WebP under `src/assets/img/products/<category>/<slug>.webp`. `alt: null` means the alt text is generated as "Brand Model, use".
5. **Hold, don't delete.** A product or brand that cannot be published yet stays in the data with `publish: "hold"` (or brand `status: "hold"`), so the decision is recorded.

## Sources (`data/sources.json`)

Required fields are `id`, `title`, `manufacturer`, `type`, `covers`, `accessed` and `status`, plus `public`, which decides whether the link may be shown. `status` records quality, for example:

- `primary-internal`: CPH's own documents;
- `official`: manufacturer documents;
- `official-different-regional-name`;
- `secondary-dealer`;
- `weak-conflicting`.

Only `public: true` sources with a URL are linked on the site.

## Adding a product

1. Add the record (copy a neighbour in the same group), with `publish: "hold"` until checked.
2. Add the cut-out image, or leave `image: null` to show a labelled plate.
3. Add specs only with a source id; add a new source to `sources.json` if needed.
4. `npm run build`. Validation errors name the field. Then set `publish: "live"`.
5. Run `node scripts/registers.js` to refresh PRODUCT_SOURCE_REGISTER.csv.
