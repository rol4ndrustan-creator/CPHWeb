# CPH website: sitemap, content structure and design direction

Mockup phase, English only. Indonesian (`/id/`) and Simplified Chinese (`/zh-cn/`) are added after the design is approved; every route below is built through a `lang` parameter so the other two languages slot in without new templates.

Source of truth: `CPH_Claude_Master_Knowledge_Base_v2.md`, with the owner decision record of 5 December 2026 overriding everything older in it.

## 1. Sitemap

```
/en/                                   Home
/en/products/                          Product finder (all records, filterable)
  /en/products/tires/                  Category: tires
  /en/products/lubricants/             Category: lubricants
  /en/products/grease/                 Category: grease
  /en/products/batteries/              Category: batteries
  /en/products/<category>/<model>/     Product detail (one per catalog record, ~60)
  /en/products/brands/                 Brand roster (owner list, 15 brands)
/en/industries/                        Industries overview
  /en/industries/mining/               Mining and hauling
  /en/industries/smelters/             Smelters and industrial parks
  /en/industries/logistics/            Transport and logistics
  /en/industries/construction/         Construction and stone crushing
  /en/industries/manufacturing/        Plants and manufacturing
  /en/industries/power/                Power generation and utilities
  /en/industries/plantation/           Plantation and forestry
  /en/industries/ports/                Ports and terminals
  /en/industries/rental/               Vehicle and equipment rental
/en/technical-support/                 Technical support overview + workflow
  /en/technical-support/tire-management/          Tire monitoring, inspection, cost comparison tool
  /en/technical-support/lubricant-analysis/       Mobil Lubricant Analysis (MLA) coordination
  /en/technical-support/lubricant-selection/      Lubricant consultation and selection
  /en/technical-support/lubrication-management/   Total Lubrication Management (TLM)
  /en/technical-support/training/                 Lubrication clinic and training
  /en/technical-support/engineering-services/     Planned Engineering Services (PES) and inspection
  /en/technical-support/plant-study/              Plant study and reliability audit
  /en/technical-support/field-support/            Technical field support
/en/distribution/                      Distribution network
  /en/distribution/makassar/           Head office and warehouse
  /en/distribution/kendari/
  /en/distribution/palu/
  /en/distribution/morowali/
  /en/distribution/jakarta/
/en/about/                             About CPH (history, vision, mission, C.A.T.U.R values)
  /en/about/customers/                 Selected customer references
  /en/about/awards/                    Recognition (historical, curated)
/en/request-a-quote/                   RFQ center (procurement)
/en/contact/                           Contact (footer)
```

Deferred to after design approval: `/en/resources/` (articles need technical review and sources), `/en/about/careers/` (no source content), `/en/industries/food-processing/` (publish only once NSF H1 or equivalent documents are verified).

Not built at all: Ternate branch (owner confirmed it does not exist), public prices, cart, checkout, stock status.

## 2. Page hierarchy and templates

| Template | Used by | Sections in order |
|---|---|---|
| Home | `/en/` | Photo-led opening with the plain offer and RFQ; facts strip; product categories as a stock list; industries index; technical support workflow; network with real warehouse photos; selected references; RFQ footer |
| Product finder | `/en/products/` | Search + filters (category, brand, application, industry, construction/type); result ledger; empty state; "send a spec instead" |
| Category | 4 pages | What to send us for this category; sub-groups with model rows; related industries; RFQ |
| Product detail | ~60 records | Model, brand, group, applications from catalog, catalog features, specification table (verified fields only, rest "on request"), documents, source page, add to RFQ list |
| Brands | 1 | Owner roster, linked to catalog records where they exist, RFQ-only otherwise |
| Industry | 9 pages | Operating problem; what to send in an RFQ (intake questions); relevant product records; relevant technical support; nearest branches; RFQ prefilled with industry |
| Technical service | 8 pages | What the service covers; data we record or collect; proposed deliverable; scope limits; specific enquiry |
| Branch | 5 pages | Real warehouse photos; address exactly as profile; stated area; coverage note; enquiry |
| About / Customers / Awards | 3 pages | Timeline (1972 confirmed only), vision, mission, values; curated references by sector; award list by issuer |
| RFQ center | 1 | Procurement checklist; RFQ form with line items, dynamic fields by category, attachment, consent; what happens next; documents available on request |

## 3. Content structure (data, not pages)

All content lives in `src/data/`. Pages are generated from it by `build.js`.

| File | Holds | Add a new… by |
|---|---|---|
| `categories.js` | Category copy, sub-groups, RFQ intake fields per category | adding one object |
| `products.js` | One record per catalog model (brand, model, group, tags, applications, features, spec object with `null` for unknown, source page, publish status) | appending one record |
| `brands.js` | Owner brand roster with category and verification notes | appending one record |
| `industries.js` | Industry pages, intake questions, product/service links | appending one record |
| `services.js` | Technical service pages | appending one record |
| `branches.js` | Branch addresses, stated areas, photos | appending one record |
| `references.js` | Customer shortlist grouped by sector + case-study model | appending one record |
| `awards.js` | Award titles by issuer cluster | appending one record |
| `site.js` | Company facts, navigation labels, UI strings | editing strings |

Every factual item carries a `status`:

- `confirmed`: stated in an A/B source and not contradicted by the owner decision record.
- `pending`: in a source but flagged for owner confirmation (spelling, permission, year, entity).
- `proposal`: our recommendation, not an operating fact.

The mockup build (`npm run build`) shows pending and proposal items with a yellow "To confirm" marker so the owner can review them in context. The production build (`npm run build:prod`) drops every pending/proposal item and every marker.

## 4. Fact register (what the site states and on what basis)

| Item | Status | Basis |
|---|---|---|
| Origin 1972 as Bengkel Mahaputra, Makassar | confirmed | Profile A/B |
| Five locations: Makassar HQ, Kendari, Palu, Jakarta, Morowali | confirmed | Profile + owner decision |
| Morowali 8,000 m² at Bahomoleo | confirmed | Owner decision |
| Makassar 20,000 m², Kendari 20,000 m², Jakarta 2,000 m² | confirmed (as profile states) | Profile |
| Total warehouse capacity "50,000+ m²" | not shown | Owner to confirm |
| Staff counts, "40+ awards" | not shown | Owner to confirm |
| Timeline years other than 1972 | pending | Alignment unreliable in extraction |
| Legal name spelling (Putraharmonis vs Putra Harmonis) | pending | Owner to confirm for footer |
| Customer shortlist (14) | pending | Owner approval + logo permission |
| Brand roster (15) | confirmed as roster, not as authorization | Owner decision; Laufen spelling flagged |
| Catalog products | confirmed as catalog listing, not as stock | Katalog CPH.pdf |
| Aeolus models | hidden | Owner roster omits Aeolus |
| Quantified performance claims in catalog (e.g. "3x oil life", "up to 3.6%") | withheld | No guaranteed outcomes; datasheet on request |
| Technical services | proposal (scope by branch pending) | Catalog p.1–2, 56–57 |
| Branch phone, WhatsApp, Mandarin PIC | pending | Not supplied |
| Email support@catur-putraharmonis.com | confirmed | Profile |

## 5. Design direction

Pinned by the brief: CPH red, black and white; the original elliptical CP logo unchanged; real warehouse photography; square corners; no gradients, glass, glow or decorative badges; red only for action, active state and emphasis.

World: **the warehouse floor and its paperwork.** The people reading this site work from delivery orders, stock cards, drum labels and tire sidewall markings. The site borrows that order rather than marketing-site habits:

- Photography from CPH's own warehouses carries every large image. No stock or generated imagery. Where a real photo does not exist yet (industry sites), a clearly marked photo slot states what picture is needed.
- Products read like a stock list: model code set large in a monospaced face, brand and group beside it, hairline rules between rows. No uniform card grids.
- Specifications read like a drum label: a ruled two-column table, units preserved, unknown values shown as "on request" rather than invented.
- Headings in Archivo Narrow (condensed, close to the wordmark), body in Archivo, model codes, sizes and addresses in IBM Plex Mono. Noto Sans SC will be added for Chinese.
- The RFQ list is the one persistent interactive element: models added from any page collect in a header tray and carry into the quote form. It replaces a cart without suggesting price or stock.

Palette: red `#BD1026`, ink `#181818`, white, stone `#F5F5F3`, body text `#444444`, rules `#D9D8D4`. Red is never used as a large background fill except the primary RFQ band.
