# Design system: "Industrial Precision"

The site reads like an engineering company's product site rather than a shop. It is dark and cinematic where it shows the operation (warehouses, products, the network) and pale and precise where people read specifications. Real CPH photographs and catalogue cut-outs carry the visuals; there is no stock photography. All styles live in `src/assets/css/site.css`.

The reference sites (Rimac, DJI Enterprise, Einride, Figure, Anduril) could not be opened from the build environment, so their influence comes from known design patterns rather than fresh study. The influences are:

- pinned horizontal product chapters;
- oversized display type;
- monospace data labels;
- sparse red accents on near-black.


## Machines-First Layer (2026-12-29)

`src/assets/css/machines.css` loads after `site.css` and wins where the two differ. Where this section and an older one below disagree, this section is right.

- **Type:** Archivo (variable) for headings and body, IBM Plex Mono for tire sizes and codes, Noto Sans SC for Chinese. Plus Jakarta Sans and Inter are no longer loaded first.
- **Ground:** cool pale grey for reading, near-black for the hero, machine photos and the part scene. Red for actions, WhatsApp green for WhatsApp.
- **Corners:** 4 to 6 px everywhere, circles only for dots. No pill buttons.
- **Labelled photo** (`src/lib/machineview.js`): real cut-out, dots and leader lines drawn at build time. From 960px the labels sit above and below; under that, numbered dots with a list.
- **Search** (`src/lib/searchbox.js`, `src/lib/searchindex.js`, `src/assets/js/machines.js`): hero, machines page and header panel (`/` opens it).
- **Homepage:** company name over its own warehouse (`.hero.hc`), who CPH is (`.who`), then what it sells. Extra tools are cards on Resources (`.tools3`), never on the homepage.
- **Inside the Tire** (`resources/inside-the-tire/`): 36 frames rendered offline by `tools/parts/tire.py`, drawn on a canvas as the page scrolls. Reduced motion, data saver and 2G get the still picture.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--ink` | #0C0D0F | Dark sections, text on light |
| `--graphite` | #17191C | Alternate dark sections |
| `--steel`, `--steel-2` | #2A2D32, #3A3E44 | Borders, checkbox outlines |
| `--mid` | #8B8F96 | Secondary text on dark only (≥ 6:1 on ink) |
| `--mute` | #5E6268 | Secondary text on light only (≥ 5.5:1 on paper) |
| `--paper`, `--paper-2`, `--white` | #F4F4F1, #E8E8E3, #FFF | Light sections, cards |
| `--red` | #C8102E | CPH red: primary actions, indices, active states. Never body text on dark |
| `--wa` | #0E7A3F | WhatsApp buttons (white text passes AA) |
| `--line-d`, `--line-l` | 12 % white, 14 % ink | Hairlines on dark, on light |

**Type**

- **Display:** Plus Jakarta Sans (variable, 200–800), weight 700 with tight tracking. It was designed in Jakarta and reads warmer than a technical grotesk.
- **Body:** Inter (variable).
- **Labels and figures:** Inter in small uppercase with wide tracking, and tabular numbers for specifications and counts.
- **Chinese:** Noto Sans SC.
- **Loading:** the Latin fonts are self-hosted and preloaded. Noto Sans SC loads from Google Fonts on Chinese pages only, without blocking rendering.
- **Scale:** fluid, from `--t-xs` 0.75 rem to `--t-5xl` clamp(3 rem … 8.4 rem).

**Layout**

- **Width and gutter:** max width 1440 px; gutter `clamp(20px, 4vw, 56px)`.
- **Section padding:** `--sec` clamp(72 px … 152 px).
- **Header:** 68 px.
- **Grids:** 1-px hairline grids, drawn with a gap on a coloured background, are the main structural motif for products, services, awards and logos.

## Components

| Component | Class | Notes |
|---|---|---|
| Header | `.hdr` | Transparent over heroes, solid after 40 px, hides on scroll down. Mega menus (`.mega`) for About, Products, Industries and Services; full-screen sheet (`.sheet`) on mobile |
| Page head | `.ph` | Dark, photo with parallax, breadcrumb, h1, lead, actions. Entrance is pure CSS (`.rise`) so it never waits for JavaScript |
| Section head | `.sh.sh-split` | Index label (`.idx`, mono with a rule), h2 left, lead and link right |
| Buttons | `.btn-red`, `.btn-line`, `.btn-white`, `.btn-wa`, `.btn-sm`, `.btn-icon` | Square corners; WhatsApp buttons carry the chat icon |
| Product card | `.pc` | Cut-out on a light radial plate (multiply blend), brand and group in mono red, model, use, two key specs, Details and WhatsApp |
| Product chapters | `.chap` | Home: pinned horizontal travel at ≥ 1100 px, stacked below |
| Industry switcher | `.ind-switch` | List and photo stage; hover or focus changes the photo |
| Network map | `.map` | Generated SVG: Natural Earth coastlines, branch pins (keyboard focusable), delivery lines drawn on scroll, served provinces outlined |
| Timeline | `.tl` | Rail with a red progress fill tied to scroll |
| Logo grids | `.logo-grid`, `.brand-wall`, `.marquee` | Customer and brand logos; the marquee pauses for reduced motion |
| Catalogue | `.cat-tabs`, `.cat-filters`, `.facet`, `.chk`, `.pgrid` | Sticky filter column on desktop, slide-in drawer on mobile |
| Product detail | `.pd`, `.pd-stage`, `.spec`, `.sizes` | Sticky product stage with a ghost model name; spec table in mono |
| CTA band | `.cta` | Red band before every footer, with the WhatsApp number |
| Floating WhatsApp | `.wa-fab` | Hidden over the home hero and when the CTA band is on screen |

## Motion

| Effect | Tool | Where |
|---|---|---|
| Reveal on scroll (fade/translate, image clip) | IntersectionObserver + CSS | `.rv`, `.rv-img` everywhere |
| Hero headline lines, page-head entrance | CSS keyframes | `.hero h1 .ln`, `.rise` |
| Hero photo sequence (every 6 s) with slow zoom | JS + CSS | Home |
| Tire parallax and rotation, page-head parallax | GSAP ScrollTrigger (scrub) | Home, inner pages |
| Pinned horizontal product chapters | GSAP ScrollTrigger + `gsap.matchMedia` | Home, ≥ 1100 px |
| Delivery lines drawing, pins popping | GSAP | Network map |
| Timeline progress | GSAP | History |
| Smooth scrolling | Lenis, fine pointers only | Desktop |
| Page-to-page transition | Cross-document View Transitions | Supporting browsers |

Motion rules:

- **Reduced motion:** with `prefers-reduced-motion: reduce`, nothing animates. Reveals are shown immediately and the marquee, Lenis, GSAP effects and hero rotation are off.
- **Without JavaScript:** all content is visible, because reveal states apply only under `html.js`.
- **No blocking:** there is no loader and no animation that blocks content.

## Images

- **Photos:** CPH site photos ship at 1600 px with an 800 px variant chosen through `srcset`.
- **Product cut-outs:** taken from the catalogue PDF at their native size (300–400 px). The CSS caps their display size so they are never blown up far beyond that. Higher-resolution files from the brands would allow larger product staging.

## Accessibility

- Skip link; visible focus rings (red on light, white on dark).
- Every interactive map pin is a focusable button.
- Mega menus work by keyboard and close with Escape.
- Filters are real checkboxes in fieldsets.
- Counts are announced through `role="status"`.
- Contrast meets WCAG AA: axe reports no serious or critical issues on any template.

## Shape (soft industrial)

- Radii: `--r` 22 px for cards and photos, `--r-m` 16 px, `--r-s` 10 px; buttons, chips, tabs and inputs are pills.
- Cards are separated by spacing and a soft shadow (`--shadow`, `--shadow-h` on hover); there are no hairline box grids.
- Full-bleed heroes and page heads keep square edges.

## Motion

All motion is off with `prefers-reduced-motion`, and every page works without JavaScript.

| Effect | Where | How |
|---|---|---|
| Page transition | every page | Cross-document View Transitions: the page lifts away and the next rises in; the header stays |
| Scroll progress | every page | Red bar at the top |
| Word reveal | section headings below the fold | Words rise out of a mask, staggered |
| Count-up | stat strips below the fold | Figures count once on arrival (figures visible at load stay still, for LCP) |
| Photo growth | home story collage, industry stage | Inset rounded frame opens to full size while scrolling |
| Pinned horizontal travel | home product chapters, History timeline (≥ 1100 px) | GSAP ScrollTrigger pin and scrub |
| Swipe rows with dots | product chapters and timeline on phones | Scroll snap; dots follow and steer |
| Stacked cards | Network facilities (≥ 1100 px, ≥ 700 px tall) | Sticky cards; the one underneath scales back |
| Tabs | industry pages: product groups | Sliding pill indicator; cards enter in sequence; arrow keys, Home and End |
| Magnetic buttons, card tilt with light | fine pointers only | Pointer position drives transform |
| Floating cut-outs | category and product heroes | Slow bob; product stage tilts towards the pointer |
