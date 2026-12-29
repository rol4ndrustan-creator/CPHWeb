# CPH live company profile: design

Approved by the owner on 29 Dec 2026 (live-meeting version first; self-reading version later).

**Intent.** Replace the 18-page PDF when CPH's team presents to mining, smelter, transport and fleet buyers. The presenter controls it with the arrow keys; it must also run offline from one HTML file.

**Goals.** Show real machines coming apart and the CPH product that suits each part. Explain nylon and radial tires, oil and synthetic oil, lithium complex and calcium grease, and batteries. Hold the whole catalogue.

**Not in scope.** The current website pages do not change. No public deployment. No Indonesian or Chinese version yet.

**Would make it a failure.** Unverified claims, invented specifications, a deck that stutters on an office laptop, or decoration that hides the product.

**Constraints.** Facts come from `src/data/` (owner decision record of 5 Dec 2026 overrides the PDF). Pending facts (customers, awards, timeline years) carry a "To confirm" marker. 3D models are unbranded and labelled as illustrations. This deck is an exception to the feedback-only motion rule in DESIGN.md.

## Approaches
1. **Real-time 3D in the browser (chosen).** Every part can be separated, selected and turned while presenting. Needs a laptop with working graphics; quality adapts automatically.
2. Pre-rendered video. More photographic, but fixed: no selecting parts, and a very large file.
3. 2D line drawings. Lightest, but does not meet "super real".

## Plan
1. `profile/src/engine.js`, `kit.js`: renderer, studio lighting, scan transition, part separation, modelling helpers.
2. `profile/src/machines/`: dump truck, excavator, wheel loader, highway truck, coach, six-wheel minibus, passenger car, nickel smelter line.
3. `profile/src/scenes/`: tire anatomy, oil, grease, battery, network map.
4. `profile/src/deck.js`, `content.js`: 1920x1080 stage, chapters, steps, catalogue.
5. `profile/build.mjs`: reads `src/data/`, bundles to one HTML file.
6. Check every step in a browser: overflow, console errors, controls, reduced motion, frame rate.

## Revision 2 (2026-12-29)

Feedback: the deck should show what CPH can supply for each machine, not teach components. Changes: each machine now runs assembled, taken apart with product labels, tires (photo, brand, pattern, size), then oils, grease and battery by lubrication point. Added a picture contents page, machine picker, brand wall, tire size finder, photo catalogue, after-sales samples from real field reports, customer logos, trophy photos and a new history. The component lessons moved to an appendix. Client view was removed because the site data now marks the history and awards as confirmed.

## Revision 3 (2026-12-29)

Feedback: match lubricants to the company's own guide, cover the vehicles that run in Makassar and the machines on mine sites, give exact type, brand and size, shorten the history, and make the machines look real. Decisions by the owner: real photos lead and the 3D models are rebuilt; mining tire sizes outside the catalogue show "Available on request" without a brand.

Changes: 16 machine types in two groups. Each opens on a real photo with products pointed at the part they serve, then the 3D take-apart where a model exists, tires per vehicle model matched by factory size, and one product per lubrication point. The history is two pages. The concept car model and its credit were removed. Cranes and mining drills are included at the owner's request, with a note that the lubricant guide does not cover them.
