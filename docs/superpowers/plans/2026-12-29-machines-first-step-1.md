# Machines-first website, step 1: Implementation Plan

> Executed natively in the session that wrote it (superpowers:executing-plans). Steps 2 to 6 of the spec get their own plan after the owner has seen this one.

**Goal:** a realistic 3D tire, a new homepage and a wheel loader page the owner can judge at desktop and phone size.

**Architecture:** the existing static generator stays. A new skin (`machines.css`, loaded after `site.css`) changes fonts, radii and colours. Machine data lives in `data/machines.json`; `src/lib/machines.js` joins it to live products. Search uses a JSON index per language. The tire is rendered offline in Blender and shipped as an image sequence.

**Tech stack:** Node 22, plain CSS and JS, Playwright, Blender 5.3 (`bpy`, offline only).

**Spec:** `docs/superpowers/specs/2026-12-29-machines-first-website-design.md`

## Global constraints
- WhatsApp only, no prices or stock claims, nothing invented, three languages, no dropped blocks or URLs.
- Remark wording and reference format exactly as in the spec.
- Archivo and IBM Plex Mono, small radii, CPH red for actions only.
- Still up to 120 KB; sequence up to 1.5 MB desktop and 700 KB phone.
- Not deployed. Pushed to the session branch only.

## Review focus
- Radial and bias must not be mixed (`29.5R25` is not `29.5-25`).
- A search with spaces, lower case or no hyphen finds the same thing.
- Unknown search text still ends in a WhatsApp button carrying that text.
- Reduced motion, data saver or a failed image leaves a readable still.
- A `?model=` that does not exist falls back to the first model.

### Task 1: Tire sample
Files: `tools/parts/tire.py`, output `src/assets/img/parts/tire/`. Whole tire, then tread, steel belts, casing and bead exposed in steps. Check: beside a real product photo, and against the size budget.

### Task 2: Machine data and matching
Files: `data/machines.json`, `src/lib/machines.js`, `scripts/validate.js`, `tests/machines.spec.js`. `tiresFor(sizes)` returns live products whose size matches exactly after normalising; none means "Available on request". Tests: 29.5R25 gives MS405 and MS301; 26.5R25 gives none; 23.5-25 gives CL728 and not CB760.

### Task 3: Search
Files: `src/lib/searchindex.js`, `src/assets/js/search.js`, `build.js`. Tests: the nine spec queries, spelling variants, no-match WhatsApp text, keyboard use.

### Task 4: Skin, header and wheel loader page
Files: `src/assets/css/machines.css`, `src/lib/layout.js`, `src/pages/machines.js`. Tests: remark present, message reference, model in the address, no overflow at four widths.

### Task 5: Homepage
File: `src/pages/home.js`. Order from the spec, every existing block kept.

### Task 6: Check
Full existing suite, screenshots at 1440, 768, 390 and 375 px, page weight.
