# Machines-first CPH website: design

Status: draft for owner approval (29 Dec 2026). Nothing in this document is built yet.

## Intent

A maintenance or purchasing person at a mine, smelter or fleet arrives with a machine, a size or an oil grade in mind. The site should show within seconds what CPH supplies for it, then open WhatsApp with those details filled in. Google should bring that person to the right page in the first place.

## Decided by the owner

- Mines and fleets come first. Shops and car owners stay, further down.
- Success is qualified WhatsApp enquiries, so the design must also serve search ranking.
- Machine matches are published without further technical checking, with a remark that they are suggestions and CPH is not responsible.
- Sizes outside the catalogue show "Available on request".
- No page or content is removed for now.
- The look is precise and technical. Machines are recent models in their real colours. 3D must be close to real, never toy-like.
- Machines are shown as real photos. 3D is used for parts only.
- No vendor-approval documents. A standby team answers WhatsApp.
- The current live design is not a reference. Content and data come from the repository.
- Machine list: the owner's ten Makassar vehicle platforms and ten mining equipment classes.

## Approaches considered

1. Licensed, detailed 3D models of whole machines, pre-rendered. Closest to real, but needs a budget and web-use licences.
2. **Real photos of machines plus realistic 3D parts (chosen by the owner).** No model purchase. Whole machines do not come apart.
3. Improving the existing code-built 3D machines. Free, but still reads as an illustration.

## Not in scope

Prices, cart, stock status, forms that send by themselves, live 3D of whole machines, a CMS, paid advertising, deleting or merging existing pages.

## What would make it a failure

- A part that looks like a toy.
- A machine search that returns nothing without offering a next step.
- An effect that delays the search box or the WhatsApp button.
- Search pages that repeat the same text with the name swapped.

## Structure

### Header, every page
Logo · Machines · Products · Industries & Services · For Shops · About (includes Bengkel Mahaputra) · Contact · search · language · WhatsApp. "Find by car" moves into For Shops and into search results.

### Search
One box, on the homepage hero and in the header of every page. It searches a small index file per language, made at build time and loaded on first focus.

- Covers machine types, machine models, tire sizes, products, oil grades, battery codes, services and car models. A car result links to the existing car finder.
- Accepts different spellings: `29.5 r25` and `29.5R25`; `HD785` and `HD785-7`; excavator, ekskavator, 挖掘机; loader and wheel loader. Radial `7.50R16` and bias `7.50-16` stay separate, each offering the other as "also see".
- Results are grouped: Machines, Sizes, Products, Shops and cars.
- No match: "Available on request", with a WhatsApp button carrying the words typed.
- Works by keyboard and without a mouse. Without JavaScript the box links to the Machines and Products pages.

These queries must return a useful result: HD785, WA500, Hino 500, excavator, 27.00R49, bucket pins, N100, 15W-40, ISO VG 46.

### Homepage, in order
1. Hero: headline, search box, six machine shortcuts, one real machine photo with product labels.
2. Machines We Serve: Mine, Site and Smelter; then Road Transport. Pick a machine, and photo and labels change in place.
3. Inside the Part: one 3D part (the tire), opened by scrolling.
4. Products, with the four existing categories.
5. Proof: customers, then awards, then brands.
6. Network map and warehouses.
7. Industries, services, company story: the existing blocks, tightened.
8. Contact.

Nothing is dropped. Long lists show a short first view with a link to the full page.

### Machine pages: `machines/` and `machines/<type>/`
Sixteen types from the company profile deck: mining dump truck, articulated dump truck, mining tipper, excavator and shovel, bulldozer, wheel loader, motor grader, vibratory roller, mobile crane, mining drill, nickel smelter line, cargo and wingbox truck, intercity bus, six-wheel truck and microbus, pickup and pete-pete, car and SUV.

Each page holds:
1. Photo with product labels and thin leader lines. On phones: the photo with numbered points and the list below it.
2. Model selector. The choice is kept in the address, so it can be shared.
3. Table: point on the machine, product, grade or size, link to the product.
4. Tires per model with factory size and matching patterns, or "Available on request" without a brand.
5. "Send this list on WhatsApp".
6. Remark, warehouses, and related sizes and industries.

Remark, directly under the product table on every machine page and in the WhatsApp message:

- EN: "Suggestion only. Check the equipment manual before ordering. CPH is not responsible for selections made from this page."
- ID: "Hanya saran. Periksa buku manual unit sebelum memesan. CPH tidak bertanggung jawab atas pilihan yang dibuat dari halaman ini."
- ZH: "仅供参考。订购前请查阅设备手册。对于依据本页面作出的选择，CPH 不承担责任。"

### Search landing pages
- Sizes, `products/tires/size/<size>/`: 7.50R16, 7.50-16, 10.00R20, 10.00-20, 11.00R20, 12.00R20, 12.00R24, 11R22.5, 14.00R25, 17.5R25, 23.5R25, 29.5R25. All have at least one live product. Content: patterns with their data, machines that use the size (left out when none is on file, as for 12.00R24), how to read it.
- Areas, `areas/<city>/`: Morowali, Kendari, Palu, Makassar, the four Sulawesi warehouses. Content: warehouse photos and address, industries nearby, machines and products relevant to them. No delivery-time claims.

With 16 machine pages and the machines index, that is 33 new pages per language, 99 in total. The size and area lists are checked against real search volume before building, if the owner can provide Search Console or Keyword Planner access. Otherwise the list stands as an estimate.

## Look

- Shares the company profile deck's language, so sales deck and website look like one company: Archivo for headings and text, a monospaced face for sizes, grades and codes, Noto Sans SC for Chinese.
- Pale neutral ground where people read; near-black for the hero and the part scenes. CPH red only for actions and active points, WhatsApp green only for WhatsApp. The machine's own paint supplies the rest of the colour.
- Thin lines, exact alignment, small corner radii. No neon, glass effects, glow or decorative icons.
- "Tire" everywhere in English. Title Case comes from the existing build step.
- Existing inner pages take the new header, footer, type and colours. Their layouts stay.

## 3D parts

| Part | Shows | Leads to |
|---|---|---|
| OTR tire (first, approval sample) | Tread, belts, casing and bead separating | OTR and truck tires |
| Hydraulic cylinder | Rod, seals, piston, oil side | Hydraulic oils |
| Wheel hub | Bearing, seal, grease | Greases |
| Engine section | Piston, rings, bearing, sump | Engine oils |

Made in Blender with ray-traced light and real material wear, then shipped as image sequences that follow the scroll or a drag. No live 3D runs on the visitor's phone. Parts are generic and unbranded, and captioned as illustrations.

**Gate:** the tire is made first and shown to the owner beside a real photo. Only the 3D work waits on this gate: machine data, search and pages continue, and the homepage slot accepts a 3D part, a photo or a drawing. The other three parts start only after the owner accepts the tire. If it is not accepted after two rounds, real cutaway photos or labelled drawings replace the 3D.

Budget per part: still image up to 120 KB; sequence up to 1.5 MB on desktop and 700 KB on phones, loaded only near the screen. Data saver and reduced motion get the still image.

HyperFrames may be used for a short hero film later. The hero does not depend on it.

## Photos

- 29 vehicle photos are on file with credits. Several show older models, for example the PC200-8.
- Missing: mining dump truck, articulated dump truck, vibratory roller, mobile crane, mining drill.
- Source: Wikimedia Commons under licences that allow commercial use, credited on the existing credits page. CPH's own field photos replace them when supplied. Never AI-generated machines.
- Prefer the newest model available. If only an older one exists, it is captioned with its true model name.
- With no acceptable photo, the page shows the products across the full width.

## Search ranking and measurement

- One subject per page; title, h1 and first paragraph name the machine, size or city. All facts are HTML text, never inside images.
- Existing canonical, language alternates, breadcrumbs and sitemap extend to the new pages. Product structured data stays without price.
- Internal links run machine → size → product → area.
- Each WhatsApp message ends with a short reference, for example `Ref: M-loader / WA500 / 29.5R25 / ID`, where the last item is the page language. It is fixed text, not a unique enquiry number. The standby team can count qualified enquiries by reference without any tool. An enquiry is qualified when it names a machine, size or product, plus a company or site.
- Click tracking stays off until the owner supplies an analytics account ID. A single function sends the event, so any provider fits.

**Domain.** Prepared WhatsApp messages already link to `www.catur-putraharmonis.com`, while the site is published on `github.io`. On 29 Dec 2026 the domain answered 403 from the build environment, from a LiteSpeed server, so its content is unknown; it may only block automated visits. Open question for the owner: who controls the domain, and is there a site or company email on it that must be kept? If launch comes before the domain is ready, message links use the published `github.io` address until the switch (builder's call). The switch needs a list of old addresses, redirects, and care not to disturb email.

## Data and build

- Starts from `claude/bold-keller-gf3rop`. Same static generator and languages, no framework.
- Machine data is copied from `profile/src/fleet.js` on `claude/peaceful-albattani-22inz1` into `data/machines.json`, with label positions, source and a confidence value: maker, dealer or usual for class. The confidence stays internal. The website copy becomes the master. Pointing the deck's sync at it is a later task, so sales and website sizes do not drift apart.
- `scripts/validate.js` checks that every product id is live, every size with no live match becomes "Available on request", and every text exists in three languages.
- Existing URLs do not change.

## Order of work

1. Tire sample, plus homepage and wheel loader page at desktop and phone size. Owner approval.
2. Machine data, 16 machine pages, search.
3. Homepage, header, footer, restyle of inner pages.
4. Size and area pages, message references.
5. Remaining three parts.
6. Full check and preview. Deployment only when the owner says "deploy".

## Done when

- The nine test queries above give useful results in all three languages.
- From the homepage, a visitor reaches a filled WhatsApp message for a named machine in three actions or fewer.
- Homepage first load is under 1.5 MB on a phone and 2.5 MB on desktop, before part sequences.
- The products page on a 390 px phone is under 15 screens on first view, with every product still reachable.
- No horizontal overflow at 1440, 768, 390 and 375 px, no console errors, no serious accessibility findings, and existing tests pass.
- Every existing URL still works.

## Left to the builder

Component names, search scoring, frame counts, animation timing, image formats, exact spacing.
