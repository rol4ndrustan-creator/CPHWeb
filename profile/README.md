# CPH live company profile

Presenter version of the company profile for live meetings. One HTML file with real-time 3D, no network needed.

## Build

```bash
cd profile && npm install && npm run build
```

Output: `profile/dist/cph-company-profile.html`. This folder is separate from the website build and is not deployed by it.

## Presenting

| Key | Action |
|---|---|
| ← → or Space | Previous or next step |
| Page Up, Page Down | Skip a whole slide |
| 1 to 8 | Go to a machine |
| X | Take the model apart or put it together |
| M | Contents |
| F | Full screen |
| R | Client view: hides slides and marks that wait for confirmation |
| E, then Ctrl+S | Edit text, then save a new copy of the file |

Drag to turn a model, scroll to zoom, click a label to see matching products. Add `?client` to open in client view, or `?q=0` to `?q=3` to fix the graphics quality (it adjusts itself otherwise).

## Where things are

- `src/content.js`: words, product matching and technical figures. Products come from `../src/data` and the build of the deck stops with an error if a matched product is no longer published.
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
