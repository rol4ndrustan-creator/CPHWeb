# Compact pages, step 1: Homepage, Network, Services

Approved by the owner on 2026-12-31 from three sample pictures.

**Why:** pages need less scrolling and must still give the information a buyer needs. Sideways sliding for content was rejected ("still the same of scrolling"). Each page may present its content its own way.

**Rules**
- Everything important is in one view; a click changes the detail in the same place.
- Only customer logos and awards move by themselves (owner, 2026-12-31). They pause on hover and stand still under reduced motion.
- Text stays in the HTML for search engines and for visitors without JavaScript.
- Same menu, colours, type and WhatsApp button everywhere. Contact bar and footer are slim on every page.

**Approaches considered:** sideways rows (rejected by the owner), one tab layout for all pages (rejected: every page would feel the same), content decides the display (chosen).

**Pages**
- Home: a mosaic of tiles. Company and building, four product groups, brands, moving awards, warehouse map, moving customer logos, industries, services.
- Network (`about/network/`): the map is the page. City pin or city button changes the panel; the map zooms to the city. `#fac-<city>` opens that city.
- Services (`services/`): three group cards, a table of the six benefit proposals (projections, never "results"), steps, then five buttons that each open one block (`#field`, `#act`, `#deliv`, `#pub`, `#calc`).

## Step 2: About, Industries, Awards

Approved by the owner on 2026-12-31 from three sample pictures.

- About (`about/`): one timeline, 1972 to 2026. A year changes the photo and story in place. Then what CPH supplies, vision and mission. History is part of this page; the old address forwards to `about/#history`. Years without an old photo show a photo of today, labelled so.
- Industries (three pages): the machine is the menu. A numbered part shows the matching product, WhatsApp and detail buttons beside it. The other scenes stay as tabs. Field conditions, package, ExxonMobil results, fleet list and benefits open from one row of buttons that follows the chosen industry.
- Awards (`about/awards/`): all trophy photos in one wall with a brand filter and a large photo. The large photo changes by itself, pauses on hover, stops when a visitor picks one and stands still under reduced motion. The full list stays, older awards open on tap.

**Later:** Products, Bengkel Mahaputra and Resources, each with its own display.

## Step 3: Products, brand pages, Bengkel Mahaputra, Resources, Customers, Contact

Approved from samples on 2026-12-31. Each page answers one question in about one and a half laptop screens.

| Page | Question | Display |
|---|---|---|
| Products | Do you have my size? | Dense grid, category chips, brand logos as filter; the chosen product beside it (phones: under its row) |
| Brand page (new, 10) | What do you have from this brand? | One table: product, use, size or specification; the chosen product beside it |
| Bengkel Mahaputra | How do I book? | Three steps: vehicle and service, workshop, message |
| Resources | Where is the guide? | List of titles; the chosen one opens beside it (phones: under it) |
| Customers | Do you serve my sector? | All logos on one still wall; a sector lights up its companies |
| Contact | How do I ask? | Choices write the WhatsApp message; five offices beside it |

Rules: nothing preselected on Contact; brand pages say "supplied by CPH", never "authorised distributor"; products without a photo say so; all pages show their content without JavaScript.

## Step 4: Choose by Need (request: "create more pages")

Buyers search by need ("oli hidrolik", "ban dump truck"). `products/choose/` lists nine needs; eight new pages each show one table (products against sizes, grades or uses). Choosing a column brings its products to the top and shows machines and a WhatsApp message beside it. On phones the columns are chips and only matching products show. Without JavaScript the full table stays readable. Built for review, not deployed.

## Step 5: every remaining page (2026-12-31)

Request: check each page and make it compact and useful like the earlier ones; no new pages.

- Category pages and shop catalogues: dense grid with the chosen product beside it.
- Product, battery size, pattern, oil and battery family pages: one-view head, then tabs over the existing blocks.
- Machines, tire sizes, power plant and areas: tighter table, related pages as lines of links.
- Services: work, deliverables, sample and result in one block; field reports and calculator behind buttons.
- Guides and chapters: blocks side by side, or tabs.
- Aspira: table first, one group at a time.
- Phones: wide tables become entries; service tabs wrap.

## Corrections after going live (Roland, 2026-12-31)

- The workshop page had become a booking form and lost what the workshops do. Now three pages: about and services, five locations, booking. Compact never means that information disappears from view.
- Products menu gains "Pilih menurut kebutuhan".
- 3D tires removed from the industry stages; the 3D tire page forwards to the tire guide.
- Search: titles for shop lines and guides (`data/seo.json`), breadcrumb data on every page with a breadcrumb, address data for the five workshops, links from related pages to the workshops, power plant oil linked from the homepage.

## Homepage redesign and white header (2027-01-02)

Approved by the owner from a sample; replaces the homepage in step 1. White header and black title band on every page. Homepage: warehouse photo per city, four product groups, industries and technical team as small real photos in one row, brands, customers and awards side by side. Map, news row, story block and workshop tile are not on the homepage; each has its own page. Warehouse sizes corrected by the owner: Makassar and Kendari 10,000 m2 each, 30,300 m2 in total. The two power plant pictures came from the owner; permission to use them is still to be confirmed.
