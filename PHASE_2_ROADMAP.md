# Phase 2 roadmap

Phase 1 publishes only finished, verified content. The tools below are kept in the repository but **not published**, because their data is incomplete and a half-working tool would undermine the catalogue's credibility. Nothing in the public navigation, sitemap or pages links to them.

## What already exists (from the V2 build)

| Tool | Code | Data | State |
|---|---|---|---|
| Equipment → product advisor | `src/pages/tools.js` (`advisor`), `src/assets/js/advisor.js` | 15 equipment models in `data/equipment/models.json`; 30 mappings in `data/compatibility.json` (24 "potential", 6 "insufficient", **0 verified**) | Works end to end, but no answer is verified against OEM documents |
| Product comparison (2–4 products) | `tools.js` (`compare`), `compare.js` | Product specs | Works; specs are thin for tires (construction only) |
| Tire cost-per-km, lubricant cost-per-hour and battery life-cost calculators | `tools.js`, `calc.js`, `calc-core.js` (unit-tested in `tests/calc-core.spec.js`) | User input only | Formulas tested; text and design still in the V2 style |

`PHASE2=1 node build.js` still renders the tool pages for local review. Their scripts read a per-language data bundle (`assets/data/<lang>.json`); that generator was removed from the public build. To revive it, restore the `bundle()` function from commit `376678b` (`build.js`) behind the same flag.

## Before any tool goes public

1. **Equipment data:** for each equipment model, get the OEM operation and maintenance manual pages for tire size and oil specifications. Every mapping must reach "verified" with a cited page, or the tool must say plainly that the match is "potential".
2. **Tire sizes:** the catalogue size tables are images. Transcribe them (or obtain the tables from Westlake, Hankook, Dunlop and MAXAM) into `products[].sizes`. Comparison and the advisor depend on this.
3. **Lubricant approvals:** confirm current OEM approvals from the latest Mobil product data sheets (several catalogue claims are held back with `withheld: true`).
4. **Owner sign-off:** the calculators show the formulas and the user's own inputs; savings examples must not be presented as CPH results without customer data and permission.
5. **Design:** restyle the tools with the Phase 1 design system and add them to the Resources page, not the main navigation.

## Later ideas (not started)

- Branch stock indicator fed from CPH's stock system (needs an export or API; no paid services without approval).
- Downloadable data sheets per product, hosted in the repository, once each brand agrees to redistribution.
- Case studies with named customers, only with written permission and real figures.
- A named Mandarin-speaking contact on the Chinese pages, with their own WhatsApp link.
- High-resolution product photography from principals, allowing larger product staging (catalogue cut-outs are 300–400 px).
