# Teraju Kinabalu Enterprise

Responsive Bahasa Melayu website for Design & Build, Interior Design, Full Renovation and Kejuruteraan Awam across Sabah. Seventeen prerendered pages follow the approved navy, gold and ivory design family. The deployment target is **Cloudflare Workers Static Assets**.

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

The default canonical domain is `https://terajukinabalu.techstudio.site`, the domain supplied for this project. Set `SITE_URL` to the final public origin **before the production build** if hosting on another domain. This updates canonical tags, structured data, social links and the sitemap. It does not configure DNS; assign the custom domain to the Worker in Cloudflare.

For a manual deployment:

```sh
npx wrangler login
npm run build
npx wrangler deploy
```

`wrangler.jsonc` configures `dist` as the static asset directory, clean URLs with `drop-trailing-slash`, and `404-page` behavior. No Worker API, database or paid third-party service is required. Do not use SPA fallback: each route already has its own HTML.

## Editing content

- `src/data.mjs`: business contacts, 17 route titles/descriptions, service links and locations.
- `src/pages.mjs`: page-specific content and section order.
- `src/components.mjs`: shared header, footer, cards, map and calculator markup.
- `public/css/site.css`: approved colour family, curves, waves, responsive type and motion.
- `public/js/pricing.mjs`: poster-derived service variants, unit conversion and estimate rules.
- `public/js/site.mjs`: calculator interactions, mobile menu, gallery filters and enquiry flow.
- `scripts/build.mjs`: prerendered HTML, truthful structured data, sitemap, robots, security headers and fonts.

## Estimates and enquiries

Five calculators cover construction, pavement, SPC/epoxy flooring, partition/ceiling and aircond. Rates are explicitly labelled as **poster references**, not current binding quotations. SPC has a 300 kps minimum; epoxy and specified partition/plaster options use the poster's indicative minimum charge. L-Box uses linear measurement. The PVC minimum is confirmed by quotation. Aircond installation prices cover labour only.

Customers can choose SPC tones and several flooring/ceiling types. All material colours are illustrative; stock and specifications are confirmed during quotation. The calculator carries its selected variant, quantity, units, reference rate and assumptions into an enquiry.

The form **prepares a WhatsApp message**. It does not send an email or save a lead to a server. Customers review and press Send in WhatsApp. No API credentials are necessary. Calculator handoff is stored only in browser session storage and can be cleared. The Privacy page remains explicitly marked as a company-review draft and is `noindex`/excluded from the sitemap.

## Images and font licensing

Production assets are committed in `public/assets`; raw ImageGen PNGs are unnecessary for building or deploying. Original usable artwork was extracted; missing/high-resolution photographs and icons were generated, then exported as lossless WebP. Responsive hero sizes avoid serving the largest image to small screens. “Visual konsep” labels distinguish generated concept illustrations from completed projects or actual office photography.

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

Read [search/competitor research](docs/seo-research.md), the [verification report](docs/verification.md), and the three visual-review reports from Astra, Terra and Sol in `docs`. Final side-by-side image comparisons are in `docs/comparisons`.

Search foundations include server-rendered content, original metadata, canonical URLs, a sitemap, business/service/breadcrumb structured data, clear scope answers and consistent branch details. Search ranking and AI-answer inclusion are not guaranteed. Connect Search Console after deployment and submit `/sitemap.xml` on the final domain.
