# Deployment guide

The site is static HTML, CSS, JS and images in `dist/`. It needs no server code, database or paid service, and it is hosted on GitHub Pages.

## Current setup (review)

`.github/workflows/pages.yml` runs on every push to `claude/bold-keller-gf3rop`, or by hand from the Actions tab. GitHub Pages serves one site per repository, so the workflow rebuilds all three versions together:

| URL | Built from | Status |
|---|---|---|
| `/CPHWeb/` | `claude/sharp-dijkstra-ago4fe` | Production (approved v1), unchanged |
| `/CPHWeb/v2/` | `claude/cph-v2` | Earlier V2 preview, unchanged |
| `/CPHWeb/v3/` | `claude/bold-keller-gf3rop` | This Phase 1 redesign |

The preview build writes `robots.txt` with `Disallow: /`, so search engines do not index it.

Requirements in the repository settings:

- **Settings → Pages → Source:** "GitHub Actions".
- **Settings → Environments → github-pages:** if deployment branches are restricted, add `claude/bold-keller-gf3rop`. Otherwise the deploy job is refused, and the Actions log says so.

Pushing to `claude/cph-v2` runs that branch's own older workflow, which publishes only production and V2 and so removes `/v3/` until the next V3 deploy. Avoid pushing there, or run this workflow again afterwards.

## Promote V3 to production

When the owner approves V3:

1. Merge this branch into the production branch (or point the workflow's production checkout at it).
2. Build production at the root with indexing on:

   ```yaml
   - name: Build production
     run: |
       npm ci --ignore-scripts
       node build.js
     env:
       BASE: /${{ github.event.repository.name }}/
       INDEX: "1"
   ```

3. Remove the V2 and V3 preview steps, or keep V3 for staging under `/v3/`.
4. Check the live site with the commands in "Verify" below, then submit the sitemap (SEO_IMPLEMENTATION.md).

## Custom domain (optional)

To serve from `www.catur-putraharmonis.com`:

1. Set the DNS CNAME `www` → `rol4ndrustan-creator.github.io`.
2. Add the domain under Settings → Pages and turn on "Enforce HTTPS".
3. In `src/lib/ctx.js`, set `site: 'https://www.catur-putraharmonis.com'`.
4. Build with `BASE=/`.

Canonicals, hreflang, the sitemap and structured data all follow.

## Build locally

```bash
npm ci
BASE=/CPHWeb/v3/ node build.js            # validates data first; fails on any data error
PREFIX=/CPHWeb/v3 PORT=4173 node serve.js # http://localhost:4173/CPHWeb/v3/id/
```

## Verify

```bash
npx playwright test        # 55 tests; builds and serves at /CPHWeb/v3/ itself
```

The suite covers:

- every template in three languages;
- console errors;
- base-path links;
- images;
- WhatsApp links;
- the contact message builder;
- catalogue filters;
- internal links;
- overflow at 1920, 1440, 1280, 768, 390 and 360 px;
- reduced motion;
- axe accessibility.

It also saves screenshots to `test-results/screens/`.

## Updating content

- Products, branches, industries, services and copy are JSON in `data/`. Edit, run `npm run build` (validation runs first), commit and push.
- New photos go to `src/assets/img/` as WebP, max 1600 px wide. Add an 800 px variant named `<name>-800.webp` and the site serves it to phones automatically.
- After product changes, run `node scripts/registers.js` to refresh the CSV registers.
