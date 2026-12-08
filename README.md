# Teraju Kinabalu (M) Sdn. Bhd.

Responsive Bahasa Melayu website with 24 prerendered pages and 16 independently presented services across Sabah. All pages follow the approved navy, gold and ivory design family. The deployment target is **Cloudflare Workers Static Assets**.

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run build
npm run dev
```

Open `http://127.0.0.1:4173`. Re-run `npm run build` after editing source files. The preview serves the built `dist` directory, redirects `.html` and trailing-slash addresses, and returns an actual 404 for unknown pages.

## Deploy to Cloudflare Workers

Connect this repository to **Workers & Pages → Create → Import a repository** and select the Workers deployment flow.

| Setting | Value |
| --- | --- |
| Root directory | Repository root |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Node version | `24` |
| Build environment variable | `SITE_URL=https://your-final-domain.example` |

The default canonical domain is `https://teraju-kinabalu.mail-82f.workers.dev`, the current public site supplied by the owner. Set `SITE_URL` to the final public origin **before the production build** if hosting on another domain. This updates canonical tags, structured data, social links and the sitemap. It does not configure DNS; assign the custom domain to the Worker in Cloudflare.

For a manual deployment:

```sh
npx wrangler login
npm run build
npx wrangler deploy
```

`wrangler.jsonc` configures `dist` as the static asset directory, clean URLs with `drop-trailing-slash`, and `404-page` behavior. No Worker API, database or paid third-party service is required. Do not use SPA fallback: each route already has its own HTML.

## Editing content

- `src/data.mjs`: business contacts, 24 route titles/descriptions, 16 service links and gallery entries.
- `src/pages.mjs`: page-specific content and section order.
- `src/components.mjs`: shared header, footer, cards, map and calculator markup.
- `public/css/site.css`: approved colour family, curves, waves, responsive type and motion.
- `public/js/pricing.mjs`: service variants, unit conversion and estimate rules.
- `public/js/site.mjs`: calculator interactions, mobile menu, gallery filters and enquiry flow.
- `scripts/build.mjs`: prerendered HTML, truthful structured data, sitemap, robots, security headers and fonts.

## Estimates and enquiries

Restaurant rates: RM280/kps for Hainanese chicken rice and RM350/kps for luxury seafood. Other shop/restaurant scopes require a quotation. Food-court construction is RM1,200,000 for 12 stalls; proposed rent is RM3,000/stall/month, giving RM36,000/month gross at full occupancy. Construction and rental are separate.


Eleven calculators cover restaurant renovation, food-court monthly rental, construction, pavement, SPC/epoxy flooring, tiles/stone, partition, ceiling, painting, plumbing and aircond. Rates retain the owner's supplied amounts and are presented as indicative estimates; the final quotation follows site and scope assessment. SPC has a 300 kps minimum; epoxy and specified partition/plaster options have an indicative RM650 minimum charge. L-Box and tile skirting use linear measurement. The PVC minimum is confirmed by quotation. Aircond, tiles/stone and plumbing installation prices cover labour only.

The owner selected the first flooring poster's five rates. See [materials, plumbing and selected logo](docs/material-services.md) for price scope and asset details. The footer and company schema include the supplied Company Registration No: 381365-U.

Customers can switch between SPC and epoxy tabs, then preview four SPC tones or four epoxy finishes in the same room. Inactive product content is hidden. Stock and specifications are confirmed during quotation. The calculator carries its selected variant, quantity, units, rate and assumptions into an enquiry.

The form **prepares a WhatsApp message**. It does not send an email or save a lead to a server. Customers review and press Send in WhatsApp. No API credentials are necessary. Calculator handoff is stored only in browser session storage and can be cleared. The Privacy page remains explicitly marked as a company-review draft and is `noindex`/excluded from the sitemap.

## Images and font licensing

Production assets are committed in `public/assets`; raw ImageGen PNGs are unnecessary for building or deploying. Original usable artwork was extracted; missing/high-resolution photographs and icons were generated, then exported as lossless WebP. Responsive hero sizes avoid serving the largest image to small screens. The December revision removes concept and source labels as requested, while keeping the gallery described as inspiration and avoiding completed-project claims. Nineteen newly prepared photographs include consistent-room floor finishes, sharp pavement surfaces and the branded aircond worker.

The geographic Sabah SVG and animated service-reach lines use sourced boundary data and projected town coordinates; see [map data and attribution](docs/map-data.md). HQ uses its supplied address in Google Maps. Semporna uses the owner's approximate Taman Pelangi coordinate (4.4547, 118.5872) with a visible area-pin note and the complete Lot A27, Lrg. 4 address. No exact lot coordinate or company Place ID is invented.

The generated artwork does not establish real projects, customer reviews or independently verified credentials. CIDB, PUKONSA and Bumiputera statements reproduce the owner's supplied business information without invented grades or registration numbers.

Libre Baskerville and Inter are self-hosted from Fontsource. Their licenses are copied to `dist/assets/fonts` during the build. The reference images have no original font metadata; these fonts were selected for visual similarity and readable responsive sizing. Body text scales to approximately 22px at 1920px and 24px at 2560px. Reduced-motion preferences are supported.

Asset provenance is recorded in `docs/*assets*.json`. The extraction scripts require the private source artwork and raw generation files in their documented workspace paths; they are optional production-asset tooling, not a build prerequisite.

## Quality and search

```sh
npm test
npm run test:browser
npx wrangler deploy --dry-run
```

For browser tests install Chromium with `npx playwright install chromium`, or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to an installed Chromium/Edge executable. Tests intercept external WhatsApp navigation; they do not send messages.

Read the [current specification and sitemap](docs/website-specification.md), [search/competitor research](docs/seo-research.md), and [December revision report](docs/december-revision.md). The earlier [verification report](docs/verification.md) and three visual-review rounds in `docs` document the initial build. Those historical comparisons predate the owner's new masonry, map and product-preview requirements.

Search foundations include server-rendered content, original metadata, canonical URLs, a sitemap, business/service/breadcrumb structured data, clear scope answers and consistent branch details. Search ranking and AI-answer inclusion are not guaranteed. Connect Search Console after deployment and submit `/sitemap.xml` on the final domain.
