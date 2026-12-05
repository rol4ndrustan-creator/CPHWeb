# DESIGN.md — CPH

World: the warehouse floor and its paperwork (delivery orders, stock cards, drum labels, sidewall markings).

## Tokens
- Color: red #BD1026 (action, active, emphasis; one full red band for RFQ), red-dark #9A0C1F (hover), ink #181818, text #444444, muted #6B6A66, rule #D9D8D4, stone #F5F5F3, white. Review marker #F4D35E on #2A2400 text.
- Type: Archivo Narrow 600/700 for headings; Archivo 400–700 for body/UI; IBM Plex Mono 400/500 for model codes, sizes, addresses, specs. Scale: 14 / 16 / 18 / 22 / 28 / 40 / 56 / 76 px (fluid clamp for top three).
- Radius: 2px. Borders 1px rule color; heavy rule 2px ink for section heads.
- Spacing: 4px base; section padding clamp(56px, 8vw, 112px).
- Shadow: only on the header tray popover (0 8px 24px rgba(24,24,24,.12)).

## Components
Header (logo, primary nav, RFQ list tray, Request a quote button), mobile nav sheet, facts strip, stock-list rows, spec ledger table, photo slot (marked placeholder), filter rail, RFQ form with line items, review marker, footer.

## Rules
- No card grids of icon+heading+text; lists and ledgers instead.
- No eyebrow/kicker labels above headings.
- Photos are CPH's own; missing photos use a labeled slot.
- Motion: only feedback (tray count, filter results, focus). Respect reduced motion.
