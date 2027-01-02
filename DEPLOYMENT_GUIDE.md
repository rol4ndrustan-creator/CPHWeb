# Deployment guide

The site is static HTML, CSS, JS and images in `dist/`. It needs no server code, database or paid service, and it is hosted on GitHub Pages.

## Current setup (live)

Live site: https://rol4ndrustan-creator.github.io/CPHWeb/id/

The `github-pages` environment only accepts deploys from `claude/cph-v2`, so the deploy workflow lives on that branch (`.github/workflows/pages.yml` there). On every push to `claude/cph-v2`, or when run by hand from the Actions tab, it:

1. checks out the redesign commit named in `DEPLOY_SOURCE` (on `claude/cph-v2`);
2. builds it with `BASE=/CPHWeb/` and `INDEX=1` (robots.txt allows crawling and lists the sitemap; no `noindex` tag);
3. publishes the result at the site root.

**To publish a change:** push it to `claude/bold-keller-gf3rop`, then on `claude/cph-v2` write that commit's full hash into `DEPLOY_SOURCE` and push. The workflow builds exactly that commit, so every release is a traceable commit on `claude/cph-v2`, and rolling back means writing an older hash. (Running "Deploy site to GitHub Pages" by hand from the Actions tab on `claude/cph-v2` rebuilds the pinned commit.) Pushing to the redesign branch alone does not change the live site; its own workflow only checks that the build passes.

The earlier versions are no longer served, so they do not compete in search. They are kept in git and can be rebuilt from their branches: v1 in `claude/sharp-dijkstra-ago4fe`, V2 in `claude/cph-v2` (its site sources, commit before the live switch).

Builds without `INDEX=1` (local and preview builds) add `<meta name="robots" content="noindex">` to every page and write `Disallow: /` to robots.txt.

Old addresses keep working: `404.html` redirects `/v2/…`, `/v3/…`, V2 `solutions/…` and `tools/…`, and v1 `request-a-quote` to their current pages.

Requirement: **Settings → Pages → Source** must stay on "GitHub Actions".

## Company domain

**Option A: upload to the company's hosting (Exabytes, LiteSpeed).** `bash tools/deploy/package.sh [output.zip]` builds the whole site for `https://www.catur-putraharmonis.com` (`SITE`, `BASE=/`, `INDEX=1`, the news from `data/news-seed`, or another folder in `NEWS_DIR`) and packs it with `.htaccess` into one ZIP. Extract it in the web root (`public_html`), after a backup of the old site. Do not touch mailboxes or DNS. Without the automatic updates below, every change needs a new ZIP. The admin page is left out: it publishes to GitHub Pages only.

**Automatic updates to Exabytes.** The workflow "Send site to Exabytes" (`.github/workflows/exabytes.yml` on `claude/cph-v2`, copy in `tools/deploy/exabytes.yml`) runs on every push to that branch, so on each deploy and each admin post. It builds the commit in `DEPLOY_SOURCE` for the company domain and `tools/deploy/ftp_sync.py` sends the changed files over FTPS.

1. Back up the old site and move it out of `public_html`; extract the ZIP there.
2. In the hosting panel, make an FTP account limited to `public_html`.
3. In GitHub, Settings, Secrets and variables, Actions, add `EXABYTES_FTP_HOST` (the server name from Exabytes, so the certificate matches), `EXABYTES_FTP_USER` and `EXABYTES_FTP_PASSWORD`. Never in chat or in the repo.
4. `EXABYTES_MODE` on `claude/cph-v2` is `test` (connects and counts, changes nothing). After a good test and the owner's yes, write `live`. `off` stops it.

The script stops when another website is still in the folder, and it only removes files it sent itself (list in `.cph-files.json` on the server). Other files and mail are not touched. Logs are public, so they show counts only. Rolling back = an older hash in `DEPLOY_SOURCE`, as for GitHub Pages; it must be a commit that has `tools/deploy/ftp_sync.py`.

**Option B: point the domain at GitHub Pages.** DNS CNAME `www` to `rol4ndrustan-creator.github.io`, add the domain under Settings, Pages, turn on "Enforce HTTPS", and build in the workflow with `SITE=https://www.catur-putraharmonis.com BASE=/`. Updates and the admin page then publish by themselves. Leave the mail (MX) records alone.

With either option, tell search engines about one address only: once the company domain is live, the github.io copy should no longer be indexed.

## Build locally

```bash
npm ci
INDEX=1 BASE=/CPHWeb/ node build.js        # the live build; validates data first
BASE=/CPHWeb/v3/ node build.js            # preview build (noindex), used by the tests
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

## What's New posts

Posts are in `news/` on `claude/cph-v2`, written by the admin page. Keep that folder when deploying. The workflow passes it to the build as `NEWS_DIR`; a copy of the workflow is in `tools/deploy/pages.yml`. See `docs/WHATS_NEW_ADMIN.md`.
