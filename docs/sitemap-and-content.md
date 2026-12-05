# CPH website: sitemap, content structure and design direction

Mockup phase, English only. Indonesian (`/id/`) and Simplified Chinese (`/zh-cn/`) are added after the design is approved; every route below is built through a `lang` parameter so the other two languages slot in without new templates.

Source of truth: `CPH_Claude_Master_Knowledge_Base_v2.md`, with the owner decision record of 5 December 2026 overriding everything older in it.

## 1. Sitemap (v2, compact)

Three pages. Procurement teams should not have to move between many pages.

```
/en/                    Home: hero, what CPH supplies, industries, five warehouses,
                        technical support, about (since 1972), customers, request a quote
/en/products/           Product finder: every catalog model, filter by category, brand,
                        industry and search; each row opens in place with uses, spec and RFQ actions
/en/request-a-quote/    Quote request form with product lines, prefilled from the RFQ list
```

Nav (order fixed by the brief): Products | Industries | Technical Support | Distribution | About CPH | Request a quote.
Industries, Technical Support, Distribution and About are sections of the home page (#industries, #support,
#distribution, #about). Industry links open the product finder filtered to that industry
(/en/products/?industry=mining). Product rows deep-link with #model (/en/products/#ms401).

Dropped from v1: one page per product, per industry, per program and per branch; the brands page;
the cost calculator; the contact page (the quote page holds the email). The data for all of them is
still in src/data and can be turned back into pages if needed.

## 2. Page structure

| Page | Sections in order |
|---|---|
| Home | Full-bleed warehouse photo with the headline in a white box; four product lines set large; nine industries on the dark band; five warehouses as a scroll sequence of photographs; technical support programs; the 1972 statement; customers by sector; request a quote with "Since 1972" set large |
| Product finder | Category tabs with counts, search, brand and industry filters; one ruled row per model that opens in place |
| Request a quote | Facts for procurement (reply, documents, email); the form in three parts |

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

## 5. Design direction (v2)

Built on the taste-skill system (src/assets/kit, copied unchanged) with the client's own palette.

- Type: Archivo only. Headings at 68% width and weight 700, close to the condensed CPH wordmark; body text at normal width.
- Colour: white ground, concrete grey #E9E9E7 for the support section, ink #1A1A1A for the industries band, CPH red #BD1026 for actions only. Square corners.
- The bold moment is the opening: the red drum aisle in Makassar, full bleed, with a large condensed headline.
- Motion: the hero enters once; the five warehouses play as a photo sequence while you scroll; the 1972 statement darkens word by word. Nothing else moves on its own.
- No video. A video built only from still photographs would add weight on slow site connections without showing anything new; a real warehouse or site film can take the hero's place later.
