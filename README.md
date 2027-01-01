# rangeway-preview

Staging build of the Current Mile network site (rebranded from Rangeway, December 2026; same source as cm.rangeway.co in `Rangeway/current-mile-group` on `cm-network`). The previous Rangeway preview is kept on the `archive/preview-2026-12-05` branch. Astro, static, deploys to a Hostinger VPS at **https://preview.currentmile.com**.

> Preview stays **noindexed** (`public/robots.txt` + `SITE.noindex` in `src/config.ts`). Do not open crawlers until production cutover.

## Local development

```bash
npm install
npm run dev
```

Opens at http://localhost:4321.

## Build and checks

```bash
npm run build
npm run preview
npm run check
npm test
```

## Deploy

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds and force-pushes `dist/` to the **`deploy-dist`** branch. The VPS polls that branch and rsyncs into `/var/www/rangeway-preview`. See [DEPLOY.md](DEPLOY.md).

## Design

- Brand: Rangeway Brand Kit v1.0 (September 2026). Sage `#505B4D`, cream `#F5EBDD`, charcoal `#282A29`, amber `#F4A855`. Raleway for headings, Source Sans 3 for body.
- The amber dot from the wordmark closes each headline (`<span class="dot">`).
- Photos sit in circles or in shapes with one large rounded side. The dotted route line on the home page is a supporting graphic, not the path mark.
- No eyebrow labels, numbered markers, or pill navigation.
- Light and dark follow the visitor's device setting (`prefers-color-scheme`). Dark uses a charcoal ground with cream text; sage fields and amber accents stay the same, and partner logos turn white. Page-level colors go through `--bg`, `--fg`, `--muted`, and `--line` in `global.css`.

## Writing rules

- No em dashes. `driver's lounge` is lowercase. "Summit", never "Rangeway Summit".
- Rangeway is the company name, never a descriptor. Do not write "a Rangeway".
- Waystations are automated and unstaffed. Basecamps are staffed. Guest accommodations are Lookouts.
- Hosting on someone else's property is ChargeVia. Do not promote hosting on this site.

## Structure

- `src/config.ts`: site details and outbound links
- `src/data/site.ts`: navigation, formats, team, partners
- `src/data/images.json`: sizes for the pre-built images in `public/images`
- `src/layouts/Base.astro`: head, fonts, header, footer
- `src/components/`: Nav, Footer, Img, Board, Comfort, Closing, FormatPage, ContactForm, Logos
- `src/pages/`: home, network (plus Waystation, Basecamp, Summit), our-story, partners, team, commitments, contact, privacy, terms, 404
- `src/styles/global.css`: tokens and shared styles

## Production cutover checklist

1. Set `RANGEWAY_SITE_ORIGIN` to the live origin (for example, `https://rangeway.co`).
2. Set `RANGEWAY_NOINDEX=false` in the build environment.
3. Confirm DNS, TLS, and the deploy target for the live host.
4. Rebuild and deploy; the build generates `robots.txt`, canonicals, OG URLs, form return URLs, and `/sitemap-index.xml` from the same origin configuration.

Example production build:

```bash
RANGEWAY_SITE_ORIGIN=https://rangeway.co RANGEWAY_NOINDEX=false npm run build
```
