# CPH data report

Generated 2026-12-05 from data/. Do not edit by hand: run `node scripts/report.js`.

## Product database

| Category | Live records | With verified specs beyond catalog group | With real photograph | With manufacturer data sheet link |
|---|---:|---:|---:|---:|
| tires | 29 | 0 | 0 | 0 |
| lubricants | 19 | 2 | 0 | 4 |
| grease | 6 | 1 | 1 | 1 |
| batteries | 6 | 0 | 0 | 0 |

Held from publication: ASR35, NEO MINE G, Neo AGC23 (Aeolus is not on the owner brand roster).

## Equipment researched

| Manufacturer | Model | Category | Requirement | Value | Status | Sources |
|---|---|---|---|---|---|---|
| Komatsu | HD785-7 | dump-truck | tire | 27.00R49 | verified-oem | src-komatsu-hd785-7, src-komatsu-nz-hd785-7 |
| Caterpillar | 777E | dump-truck | tire | 27.00R49 | secondary | src-barloworld-777e |
| Komatsu | WA500-6 | wheel-loader | tire | 29.5R25 | secondary | src-ritchie-wa500-6 |
| Komatsu | WA500-8 | wheel-loader | tire | 29.5R25 | secondary | src-lectura-wa500-8 |
| Caterpillar | 950 GC | wheel-loader | tire | 23.5R25 | verified-oem | src-cat-950gc |
| Komatsu | GD535-5 | motor-grader | tire | — | missing | src-komatsu-gd535-5 |
| Komatsu | PC200-8 | excavator | engineOil | — | missing | src-komatsu-pc200-8-manual |
| Komatsu | PC200-8 | excavator | hydraulicOil | — | missing | src-komatsu-pc200-8-manual |
| Hino | Ranger FM 260 JD | dump-truck | tire | 11.00-20 16PR | secondary | src-moladin-hino500 |
| Hino | Ranger FM 260 JD | dump-truck | engineOil | API CK-4 / CJ-4 / CI-4 (Hino genuine oil categories) | secondary | src-hino-oil-flyer |
| Hino | FM 280 JD R Mining | dump-truck | tire | 11.00-20 16PR | secondary | src-oto-fm280jdr |
| Mitsubishi Fuso | Fighter X FN 62 F HD R | dump-truck | tire | 11.00-20 16PR | secondary | src-srikandi-fn62f |
| UD Trucks | Quester CWE 370 6x4 | heavy-truck | tire | 11.00-20 16PR | secondary | src-zigwheels-cwe, src-ud-cwe370-sheet |
| Isuzu | Giga FVZ 34 P | heavy-truck | tire | 11.00-20 16PR | secondary | src-isuzu-giga-fvz |
| Sinotruk HOWO | HOWO 371 6x4 dump | dump-truck | tire | 12.00R20 | conflicting | src-howo-listings |
| Toyota | Hilux Double Cab 2.4 4x4 | pickup | tire | 265/65R17 | conflicting | src-autofun-hilux, src-toyota-hilux-leaflet |
| Mitsubishi Motors | Triton (top trim) | pickup | tire | 265/60R18 | verified-oem | src-mitsubishi-triton-table |

### Requirement verification

- verified-oem: 3
- secondary: 9
- missing: 3
- conflicting: 2

## Compatibility mappings

- potential: 24
- insufficient: 6

No mapping is "verified" yet: a verified mapping needs both an OEM-documented equipment requirement and a confirmed CPH product in that exact size or specification. Pattern-by-size availability is not in the catalog extract.

## Source register

| ID | Title | Manufacturer | Type | Covers | Accessed | Status | Public |
|---|---|---|---|---|---|---|---|
| src-cph-catalog | Katalog CPH (owner-supplied catalog, 57 pages) | PT Catur Putraharmonis | distributor-catalog | All product records: models, groups, applications, catalog features | 2026-12-05 | primary-internal | no |
| src-cph-profile | Company Profile CPH 2026 | PT Catur Putraharmonis | company-profile | Locations, warehouse areas, photographs, customer references, history | 2026-12-05 | primary-internal | no |
| src-mobil-delvac-modern-fp | [Mobil Delvac Modern 15W-40 Full Protection, product data sheet (Europe region)](https://www.mobil.com/en-dk/Commercial-Vehicle-Lube/pds/eu-xx-Mobil-Delvac-Modern-15W-40-Full-Protection) | ExxonMobil | tds | SAE 15W-40; API CK-4 listed; ACEA E7, E11 | 2026-12-05 | official-different-regional-name | yes |
| src-mobil-delvac1-5w40 | [Mobil Delvac 1 5W-40, product data sheet](https://www.mobil.com/en-gb/commercial-vehicle-lube/pds/gl-xx-mobil-delvac-1-5w-40) | ExxonMobil | tds | SAE 5W-40; API CI-4 PLUS, CI-4, CH-4 listed on UK/US sheets | 2026-12-05 | official | yes |
| src-mobil-delvac-legend | [Mobil Delvac Legend 15W-40 Heavy Duty, product data sheet](https://www.mobil.com/en-gb/commercial-vehicle-lube/pds/eu-xx-mobil-delvac-legend-15w-40-heavy-duty) | ExxonMobil | tds | SAE 15W-40 heavy-duty diesel oil | 2026-12-05 | official-different-regional-name | yes |
| src-mobil-dte10excel | [Mobil DTE 10 Excel Series, product data sheet](https://www.mobil.com/en-us/industrial/pds/na-xx-mobil-dte-10-excel-series) | ExxonMobil | tds | ISO VG 15, 22, 32, 46, 68, 100, 150; ISO L-HM across grades | 2026-12-05 | official | yes |
| src-mobil-xhp220 | [Mobilgrease XHP 220 Series, product data sheet](https://www.mobil.com/en-ch/Grease/pds/gl-xx-Mobilgrease-XHP-220-Series) | ExxonMobil | tds | Lithium complex thickener; ISO VG 220 base oil; NLGI 00 to 3 | 2026-12-05 | official | yes |
| src-cph-photo-xhp222 | Photograph of a Mobilgrease XHP 222 drum label, CPH Kendari warehouse | PT Catur Putraharmonis | photograph | Mobilgrease XHP 222, NLGI 2, 180 kg drum | 2026-12-05 | primary-internal | no |
| src-komatsu-hd785-7 | [Komatsu HD785-7 specification sheet (CEN00136-08)](https://komatsu.jp/en/worldwide/PDF/HD785-7_CEN00136-08.pdf) | Komatsu | oem-spec-sheet | Standard tire 27.00 R49 | 2026-12-05 | official | yes |
| src-komatsu-nz-hd785-7 | [Komatsu New Zealand, HD785-7 product page](https://www.komatsu.com/en-nz/products/equipment/dump-trucks/mechanical-rigid-trucks/hd785-7) | Komatsu | oem-web | Standard tire 27.00 R49 | 2026-12-05 | official | yes |
| src-cat-950gc | [Cat 950 GC Wheel Loader, product page (cat.com)](https://www.cat.com/en_US/products/new/equipment/wheel-loaders/medium-wheel-loaders/1000029532.html) | Caterpillar | oem-web | Dimensions based on MAXAM MS302 23.5R25 L3 radial tires; tire offerings vary by region | 2026-12-05 | official | yes |
| src-barloworld-777e | [Barloworld Equipment (Cat dealer), 777E specifications](https://barloworld-equipment.com/new-equipment/1000027608-777e) | Caterpillar | authorised-dealer | Standard tire 27.00R49 (E4) | 2026-12-05 | secondary-dealer | yes |
| src-ritchie-wa500-6 | [Ritchie Specs, Komatsu WA500-6](https://www.ritchiespecs.com/model/komatsu-wa500-6-wheel-loader) | Komatsu | third-party-database | Standard tire 29.5 R25 | 2026-12-05 | secondary | yes |
| src-lectura-wa500-8 | [Lectura Specs, Komatsu WA500-8](https://www.lectura-specs.com/en/model/construction-machinery/wheel-loaders-komatsu/wa500-8-11737146) | Komatsu | third-party-database | Standard tires 29.5 R 25 | 2026-12-05 | secondary | yes |
| src-oto-fm280jdr | [oto.com, Hino FM 280 JD R Mining](https://www.oto.com/truk-baru/hino/fm-280-jd-r-mining) | Hino | third-party-listing | 11.00-20-16PR front and rear | 2026-12-05 | secondary | yes |
| src-moladin-hino500 | [Moladin, Hino Ranger 500 Series specifications](https://moladin.com/mobil-baru/hino/hino-ranger-500-series/spesifikasi) | Hino | third-party-listing | 11.00-20-16PR, variant not stated | 2026-12-05 | secondary | yes |
| src-hino-oil-flyer | [Hino Genuine Oil flyer 2021](https://www.hino.com/assets/oil_flyer_2021.pdf) | Hino | oem-document | Hino genuine oil: API CK-4, CJ-4, CI-4 PLUS, CI-4 categories; SAE 10W-30 | 2026-12-05 | official-not-model-specific | yes |
| src-srikandi-fn62f | [Fuso Fighter X FN 62 F HD R brochure (dealer-hosted)](https://srikandi.com/assets/upload/Fighter%20X%20FN%2062%20F%20HD%20%20R/073b593c1b058f92d1656d5eab9dce2a.pdf) | Mitsubishi Fuso | brochure-dealer | 11.00-20-16PR single and dual; radial and bias options | 2026-12-05 | secondary-dealer | yes |
| src-zigwheels-cwe | [Zigwheels, UD Quester CWE specifications](https://www.zigwheels.co.id/en/truk-baru/ud/quester-cwe/spesifikasi) | UD Trucks | third-party-listing | 11.00-20-16PR | 2026-12-05 | secondary | yes |
| src-ud-cwe370-sheet | [UD Trucks, CWE 370 6x4R specification sheet](https://udtrucks.co.jp/sites/default/files/2023-02/FA%20CWE%20370%206x4R.pdf) | UD Trucks | oem-spec-sheet | Tire size field present; value not extracted | 2026-12-05 | official-unreadable | yes |
| src-howo-listings | [Exporter listings, Sinotruk HOWO 371 6x4 dump](https://e5787fb17ae57669.en.made-in-china.com/product/WEIYLwKrbhpB/China-Heavy-Duty-HOWO-371HP-Heavy-Duty-Dump-Truck-with-New-Tyres-Available.html) | Sinotruk | exporter-listing | 12.00R20, 10 tires plus spare; conflicting 12.00R22.5 on another listing | 2026-12-05 | weak-conflicting | no |
| src-toyota-hilux-leaflet | [Toyota Astra, Hilux Double Cab leaflet 2020](https://www.toyota.astra.co.id/sites/default/files/2020-09/brochures/leaflet_hilux_dcab_2020_0.pdf) | Toyota | oem-brochure | Hilux 2.4 double cab variants; text shows 225/70 R17 in one block | 2026-12-05 | official-conflicting | yes |
| src-autofun-hilux | [Autofun, Toyota Hilux double cab specifications](https://www.autofun.co.id/mobil/toyota/hilux/news) | Toyota | third-party-listing | 265/65 R17 for E, G, V double cab | 2026-12-05 | secondary | yes |
| src-mitsubishi-triton-table | [Mitsubishi Motors Indonesia, Triton specification table](https://www.mitsubishi-motors.co.id/our-cars/tabel-spesifikasi/triton) | Mitsubishi Motors | oem-web | 265/60R18 front, rear and spare on top trim; 18-inch alloy | 2026-12-05 | official | yes |
| src-komatsu-pc200-8-manual | [Komatsu PC200-8 Operation and Maintenance Manual, table of fuel, coolant and lubricants](https://komatsu.jp/en/worldwide/PDF/PC200_200LC-8MO_CEN00489-04_99651.pdf) | Komatsu | oem-spec-sheet | Specification sheet located; lubricant table not extracted | 2026-12-05 | not-extracted | yes |
| src-komatsu-gd535-5 | [Komatsu GD535-5 specification sheet (South Africa)](https://komatsu.co.za/sites/default/files/2020-01/Grader%20GD535-5%20Spec%20Sheet.pdf) | Komatsu | oem-spec-sheet | Engine SAA6D107E-1; tire size not found in extract | 2026-12-05 | not-extracted | yes |
| src-isuzu-giga-fvz | [Zigwheels, Isuzu Giga FVZ specifications](https://www.zigwheels.co.id/en/truk-baru/isuzu/giga-fvz/spesifikasi) | Isuzu | third-party-listing | 11.00-20-16PR for FVZ line (not variant-specific) | 2026-12-05 | secondary | yes |

### Conflicts and notes kept for technical review

- src-mobil-delvac-modern-fp: CPH catalog sells 'Super Defense'. Regional names and approvals differ: confirm the Indonesian PDS before quoting API CK-4.
- src-mobil-delvac1-5w40: CK-4 and ACEA E11 appear only on Delvac 1 ESP 5W-40, a different product.
- src-mobil-delvac-legend: CPH catalog sells 'Standard Defense'. API CI-4 appears on the Mexican 'Protection' sheet only. Confirm Indonesian PDS.
- src-hino-oil-flyer: US market flyer; not the FM 260 JD owner manual.
- cat-950gc tire: Cat states dimensions are based on MAXAM MS302 23.5R25 L3; offerings vary by region.
- komatsu-gd535-5 tire: 14.00-24 is common on Komatsu graders but not confirmed for GD535-5.
- komatsu-pc200-8 hydraulicOil: Sources conflict on tank capacity (190 L vs 246 L).
- hino-fm260jd tire: Listed for the Ranger 500 Series without naming the variant.
- hino-fm260jd engineOil: Not the Indonesian owner manual.
- fuso-fn62f-hdr tire: Brochure lists radial and bias options.
- ud-cwe370 tire: Official sheet has the field; value not extracted.
- isuzu-giga-fvz34p tire: Listed for the FVZ line, not this variant.
- howo-371-6x4 tire: Exporter listings only; one listing shows 12.00R22.5.
- toyota-hilux-dc-24 tire: Official leaflet text also shows 225/70 R17.
- mitsubishi-triton-top tire: Lower trims use 16- and 17-inch wheels.

## Data gaps

### Equipment manufacturers with no researched model yet

Hitachi, Kobelco, Volvo Construction Equipment, SANY, XCMG, LiuGong, SDLG, Hyundai (construction), Doosan / Develon, Mercedes-Benz, Scania, Volvo Trucks, Shacman, FAW, Foton, Honda, Suzuki, Daihatsu, Nissan, Hyundai, Ford

### Equipment records missing OEM documentation

- Caterpillar 777E: tire (secondary)
- Komatsu WA500-6: tire (secondary)
- Komatsu WA500-8: tire (secondary)
- Komatsu GD535-5: tire (missing)
- Komatsu PC200-8: engineOil (missing), hydraulicOil (missing)
- Hino Ranger FM 260 JD: tire (secondary), engineOil (secondary)
- Hino FM 280 JD R Mining: tire (secondary)
- Mitsubishi Fuso Fighter X FN 62 F HD R: tire (secondary)
- UD Trucks Quester CWE 370 6x4: tire (secondary)
- Isuzu Giga FVZ 34 P: tire (secondary)
- Sinotruk HOWO HOWO 371 6x4 dump: tire (conflicting)
- Toyota Hilux Double Cab 2.4 4x4: tire (conflicting)

### Product data still needed from CPH or principals

- Size range per tire pattern (catalog tables were images in the extract)
- Load index, speed symbol, ply rating, tread depth per size
- Indonesian product data sheets for Mobil Delvac Modern 15W-40 Super Defense and Delvac Legend 15W-40 Standard Defense
- Viscosity grades and packs for the remaining Mobil series
- Battery codes, voltage, Ah, CCA and dimensions for GS Astra and Incoe
- Product photographs and tread pattern images (the catalog PDF on Google Drive is private to its owner)
- Brands on the roster with no catalog records: Michelin, Falken, Laufen, Maxima, Liqui Moly, Aspira, Denso
