# CPH live company profile

Presenter version of the company profile for live meetings. One HTML file with real-time 3D, no network needed.

## Build

```bash
cd profile && npm install && npm run build
```

Output: `profile/dist/cph-company-profile.html`. This folder is separate from the website build and is not deployed by it.

## Updating products, photos, customers and awards

```bash
git fetch origin claude/bold-keller-gf3rop && npm run sync && npm run build
```

The sync reads the branch the public site is built from, keeps only published products, and never writes to it. It needs Python with Pillow. Pass another ref with `node sync.mjs <ref>`.

## Presenting

| Key | Action |
|---|---|
| ← → or Space | Previous or next step |
| Page Up, Page Down | Skip a whole slide |
| 1 to 9 | Go to a machine (the rest are in the picker and the tabs) |
| X | Switch between the photo and the 3D model |
| M | Contents |
| F | Full screen |
| T, C | Tire size finder, catalogue |
| E, then Ctrl+S | Edit text, then save a new copy of the file |

Drag to turn a model, scroll to zoom, click a label or a product card to see photos, brand and sizes. Add `?q=0` to `?q=3` to fix the graphics quality (it adjusts itself otherwise).

## Where things are

- `src/fleet.js`: the machines: models, factory tire sizes, lubricants per point, and where each label sits on the photo. Tires are matched from the catalogue by size, so a size with no pattern shows "Available on request".
- `src/content.js`: words and technical figures. The deck stops with an error if a matched product is no longer in the data.
- `assets/vehicles/`: photos added for this deck, cut out from the background, with author and licence in `credits.json`.
- `data/site.json`, `assets/img/`: snapshot of the live website data and photos. Do not edit by hand; run the sync below.
- `assets/profile-pdf/`: four brand logos and one photo taken from the printed company profile, sharper than the website copies.
- `src/deck.js`: slides, steps, transitions, labels.
- `src/engine.js`, `src/kit.js`: renderer, materials, modelling parts.
- `src/machines/`, `src/scenes/`: 3D models. All are illustrations, unbranded and not to scale.

## Sources to recheck before specifying

- Engine oil shares: https://dieselnet.com/tech/lube.php
- Mobil SHC Gear 220: https://www.mobil.com/en-bm/industrial/pds/gl-xx-mobil-shc-gear-series
- Mobilgear 600 XP 220: ExxonMobil performance profile
- Grease dropping points: https://www.machinerylubrication.com/Articles/Print/1352

Figures were read from search extracts, not the full pages. Check them against the current data sheets.

### Lubricants per machine

From the company's "Product Knowledge Lube" guide, which calls itself a general recommendation. The guide has no page for cranes or mining drills; those two use the general heavy equipment products. The equipment manual decides the final grade.

### Factory tire sizes

Read from search extracts of maker brochures and dealer listings, not from the full documents. The technical team should confirm them against the vehicle before quoting. Known weak points:

- From a specification database or dealer, not the maker: HOWO 6x4, Axor 2528, Fighter FN 61, XCMG XDR80, Dutro 130, Elf microbus, Gran Max 1.3, Innova Zenix G, O 500 RSD, OH 1626 and Scania K410IB by market.
- Sources disagree: Triton, Hilux V, Hino FM 280 with ABS, Komatsu GD535. The Volvo A30 also comes on 23.5R25.
- Not found, marked "Usual sizes for this class": Komatsu GD505A, Hino RK8.

## Credits

- Indonesia outline: Natural Earth, public domain.
- Vehicle photos, cut out from the background, and two industry photos: Wikimedia Commons, listed on the last slide. The licences require that slide to stay.

## Photos still to add

Machines with no photo show their products across the full width. Put a cut-out in `assets/vehicles/`, add it to `credits.json`, set the photo id in `src/fleet.js` and place its labels in `HOT`.

- No machine photo: mining dump truck, articulated dump truck, vibratory roller, mobile crane, mining drill.
- Products marked "Photo on request": MAXAM MS305 and MS968A, Hankook DM06 and AH31, Mobil Delvac Modern 15W-40 Super Fleet, Mobil Delvac Modern Coolant.

## Compact PDF

`npm run pdf` writes `dist/CPH-Company-Profile.pdf`: 16 A4 landscape pages, about 5 MB (the last three are the product guide by machine), for email and WhatsApp. It uses the same data as the live deck.

- `pdf/pages.js`: page content. `OUT` lists the brands left out (MRF, Apollo); passenger car tires are left out too. The build stops if any other catalogue product is missing.
- `pdf/industries.js`: the nine industries, shortened from `data/industries.json` on the live site.
- `pdf/pdf.css`: layout. The build prints "DOES NOT FIT" when something spills off a page.
- `pdf/images.py`: shrinks the photos (needs Python with Pillow).
- `private/` (never commit it, this repository is public): the BTR plant photos on the industrial page. Recreate them with `python3 pdf/btr.py <report>.pdf`, from the BTR Engineering Benefit Report in the company Drive.
- `pdf/tread.py`: cuts every tire photo to the same tread close-up, into `assets/pdf/tread/`. Add new tires to its `CUT` list.
- `assets/pdf/`: the PDF's own photos. `trucks` and `van` come from the Dunlop catalog photos on the CPH website. `ind-ports` and `ind-plantation` are Wikimedia Commons photos, credited on the last page. `dump-3d` is a picture of the deck's own 3D truck.
