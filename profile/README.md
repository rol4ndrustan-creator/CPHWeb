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
| 1 to 8 | Go to a machine |
| X | Take the model apart or put it together |
| M | Contents |
| F | Full screen |
| T, C | Tire size finder, catalogue |
| E, then Ctrl+S | Edit text, then save a new copy of the file |

Drag to turn a model, scroll to zoom, click a label or a product card to see photos, brand and sizes. Add `?q=0` to `?q=3` to fix the graphics quality (it adjusts itself otherwise).

## Where things are

- `src/content.js`: words, product matching and technical figures. `MACHINES` holds the tires, oils, grease and battery shown for each machine. The deck stops with an error if a matched product is no longer in the data.
- `data/site.json`, `assets/img/`: snapshot of the live website data and photos. Do not edit by hand; run the sync below.
- `assets/profile-pdf/`: four brand logos and one photo taken from the printed company profile, sharper than the website copies.
- `assets/render/`: machine tiles made by `render-tiles.mjs`.
- `src/deck.js`: slides, steps, transitions, labels.
- `src/engine.js`, `src/kit.js`: renderer, materials, modelling parts.
- `src/machines/`, `src/scenes/`: 3D models. All are illustrations, unbranded and not to scale.

## Sources to recheck before specifying

- Engine oil shares: https://dieselnet.com/tech/lube.php
- Mobil SHC Gear 220: https://www.mobil.com/en-bm/industrial/pds/gl-xx-mobil-shc-gear-series
- Mobilgear 600 XP 220: ExxonMobil performance profile
- Grease dropping points: https://www.machinerylubrication.com/Articles/Print/1352

Figures were read from search extracts, not the full pages. Check them against the current data sheets.

## Credits

- Passenger car body: "Car Concept" by Eric Chadwick, © 2024 Darmstadt Graphics Group GmbH, CC BY 4.0. Textures, plates and wipers removed, materials replaced.
- Indonesia outline: Natural Earth, public domain.
- Vehicle and two industry photos: Wikimedia Commons, listed on the last slide. The licences require that slide to stay.
