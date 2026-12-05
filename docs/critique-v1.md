# Critique of the live site (v1, December 2026)

Reviewed: https://rol4ndrustan-creator.github.io/CPHWeb/en/ and /en/products/?industry=mining, at 1440 and 390 px, against the CPH brief and the Impeccable, Taste and Frontend Design guidance.

## What works
- Real CPH warehouse photography and the original logo.
- Facts are held in data files with a status, so nothing unverified reaches the page by accident.
- The product finder filters by category, brand, industry and search, and keeps the state in the URL.

## What fails

| # | Problem | Where | Why it matters |
|---|---|---|---|
| 1 | The product catalog is a text list. No product images, no tread patterns, no specs visible until a row is opened. | /products/ | Buyers compare by looking. It reads like an internal database export. |
| 2 | Every home section is forced to one full screen. Short sections float in large empty areas. | Industries, Customers, About | Looks unfinished and pushes useful content far down the page. |
| 3 | Headings are set very large in a narrow condensed cut. | Hero, product rows | Specification and product names are harder to read, and the hero pushes the product entry points below the fold. |
| 4 | No product images anywhere. | Catalog, home | A distributor with 60 catalog models shows none of them. |
| 5 | The RFQ list, quote form and mailto workflow imitate e-commerce checkout. | Header, products, quote page | CPH sells through its sales team on WhatsApp. The form ends in "not sent yet". |
| 6 | One language only. | All pages | Indonesian is the default market language; Chinese-speaking buyers at the nickel parks are a priority. |
| 7 | No tools: no comparison, no equipment lookup, no cost calculator. | — | Procurement and maintenance teams need reasons to come back and to share the site internally. |
| 8 | Industries, services and branches lost their own pages in v1. Each is one line on the home page. | Home | Too thin to persuade a mining or smelter buyer, and nothing for search engines to index. |
| 9 | Review tags ("To confirm") appear on the public site. | Footer, support, customers | Internal notes leak into the customer view. |
| 10 | The navigation centres the logo between two groups; the logo becomes small and the main action competes with "RFQ list". | Header | Weak brand presence; two competing actions. |

## Direction for v2
- A product-led catalog with image frames on every card, verified specs on the card, grid and list views, category-specific filters and comparison.
- Varied editorial sections sized to their content, not to the screen.
- Semi-condensed headings only for display; normal-width text for paragraphs and specifications.
- WhatsApp as the one conversion path, with prefilled messages built from the page or tool.
- Indonesian, English and Simplified Chinese on every page.
- Internal verification notes kept in the data and in docs/, never on the page.
