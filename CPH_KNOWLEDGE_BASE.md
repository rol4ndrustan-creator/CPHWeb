# CPH knowledge base

Facts used on the website, with their source and status. Sources:

- **Profile:** COMPANY PROFILE CPH 2025 v3 (pptx, owner-supplied), id `src-cph-profile-2025v3`.
- **Catalogue:** Katalog CPH (PDF, 57 pages, owner-supplied), id `src-cph-catalog`.
- **Owner:** statements from the owner in the project brief.

The data files are the system of record; this page summarises them for people.

## Company

| Fact | Value | Source | Status |
|---|---|---|---|
| Legal name | PT Catur Putraharmonis (CPH) | Profile | Spelling "Catur Putra Harmonis" also appears in sources: confirm registered form |
| Origin | 1972, Bengkel Mahaputra, a car workshop in Makassar | Profile | Confirmed |
| Positioning | Industrial & Fleet Solutions: tires, lubricants, grease, batteries and technical support | Profile, brief | Confirmed |
| Sales WhatsApp | +62 811-4150-3957 | Owner | Confirmed |
| Email | support@catur-putraharmonis.com | Profile | Confirmed |
| Vision | To be the preferred partner in driving productivity and value creation for our customers' operations | Profile | Confirmed |
| Mission | Integrated solutions that raise productivity, backed by reliable availability, flexible commercial options and continuous innovation | Profile | Confirmed |
| Values | C.A.T.U.R.: Creativity, Adaptability, Trustworthy, Unity, Results-driven | Profile | Confirmed (names only, no published descriptions) |
| Staff | Makassar 100, Kendari 45 | Profile | Confirmed for these two sites only |
| Mandarin-speaking salesperson | Not yet named | Brief | **Pending** |
| Head-office phone, social handles | Not supplied / unconfirmed | n/a | **Pending**: not published |

## Timeline (profile slide "Our Journey of Growth & Service")

| Year | Milestone |
|---|---|
| 1972 | Starts as Bengkel Mahaputra, Makassar |
| 1993 | Main branch opens in Kendari |
| 1996 | PT Catur Putraharmonis registered as distributor and workshop company, HQ Makassar |
| 2005 | Main branch opens in Palu |
| 2011 | MURI record as the largest workshop company; fifth workshop branch in Makassar |
| 2020 | Three best-distributor awards from supplier partners in one year |
| 2026 | Branch and warehouse at Bahomoleo, Morowali |

**To confirm:** the profile dates Morowali to 2026, while earlier project data said 2025. The site follows the profile.

## Network

| Site | Role | Address | Warehouse area |
|---|---|---|---|
| Makassar | Head office and warehouse | Jl. Prof. Ir. Sutami No. 12 (Tol), Makassar 90212 | 20,000 m² |
| Kendari | Branch and warehouse | Jl. Y Wayong No. 9 (Bypass), Kendari 93117 | 20,000 m² |
| Palu | Branch and warehouse | Jl. I Gusti Ngurah Rai No. 39C, Tawanjuka, Palu 94116 | Not stated, so not shown |
| Morowali | Office and warehouse | Jalan Trans Sulawesi, Desa Bahomoleo, Bungku Tengah, Morowali 94973 | 8,000 m² (owner; supersedes 9,000 m² on the profile map) |
| Jakarta | Branch and warehouse | Jl. Yos Sudarso North No. 14, Rawabadak Utara, Koja, Jakarta Utara 14230 | 2,000 m² |

- **Served by delivery** (no branch): West Sulawesi, North Sulawesi, Gorontalo, North Maluku, Maluku.
- **Ternate:** not listed as a branch, per the brief.
- **Map pins:** placed at city level. Exact coordinates are pending, so directions links search by address.

## Brands

| Brand | Category | Status on site |
|---|---|---|
| Mobil | Lubricants, grease | Shown (catalogue). Distributor/authorisation status is **not** claimed |
| Hankook, Westlake, Dunlop, MAXAM | Tires | Shown with catalogue products |
| Champoil | Grease | Shown |
| GS Astra, Incoe | Batteries | Shown |
| Michelin, Maxima | Tires / unstated | Logo on the brand wall (profile), no products |
| Aeolus | Tires | **Held**: in the catalogue but omitted from the owner's roster; not shown anywhere |
| Falken, Laufen(n), Liqui Moly, Aspira, Denso | Various | Pending: not shown |

## Recognition (profile slide "Award Winning Excellence")

Awards from Hankook, Dunlop, ExxonMobil, Michelin and Astra Otoparts, 2003–2022. They are listed with the names exactly as printed; the full list is in `data/company.json` → `recognition`.

## Customers

The profile lists 45 companies, grouped on the site as:

- Nickel parks and Chinese-invested processing (14)
- Indonesian mining and processing (5)
- Transport and logistics (10)
- Rental and fleets (4)
- Power, cement, agribusiness and others (12)

**Logo permission is not confirmed for any of them.** The site states that the logos come from the company profile.

## Products

There are 63 catalogue records (60 live, 3 held). Specifications come only from the catalogue or from manufacturer data sheets named in PRODUCT_SOURCE_REGISTER.csv. Tire size tables in the catalogue are images; sizes are published only where the data already held them. Sizes and packs are confirmed by sales on each quotation.

## Language

Bahasa Indonesia is the default. Chinese terms follow the brief, for example 轮胎 tires, 润滑油 lubricants, 润滑脂 grease and 蓄电池 batteries; full strings are in `data/i18n/`.
