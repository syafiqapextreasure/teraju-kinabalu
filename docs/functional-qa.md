# Functional browser verification

## Header and partition image follow-up

The Servis disclosure now uses an aligned SVG chevron with a transparent background in both hover and expanded states. Nine widths from 360 to 2560 px passed menu bounds, 44px touch-target, keyboard, Escape and hover checks. Four distinct ImageGen partition photographs replace repeated icons, with lossless WebP at 640, 1024 and 1536 px. Seven widths from 360 to 2560 px passed image loading, card clipping, page overflow and all four calculator-selection checks. Three existing Playwright navigation/partition cases passed. Generation prompts and asset dimensions are recorded in `partition-image-prompts.json` and `partition-assets.json`.

## Initial build verification

Playwright ran both browser suites in headless Edge after the three design comparison rounds. All 12 Playwright cases passed on the Node preview at port 4173 and on the local Cloudflare Workers runtime at port 8787. One case contains ten additional mobile, keyboard, form and reduced-motion probes.

| Area | Verified behavior |
|---|---|
| Routes and SEO | All 17 pages return 200, render one H1 and have unique titles and descriptions, canonical URLs, valid internal links and anchors, and accessible Open Graph images. The public pages carry a consistent company entity, two Sabah office contacts, breadcrumbs where applicable and service data on detail pages. The draft privacy page is `noindex` and omitted from the 16-URL sitemap. |
| Routing and assets | Unknown routes serve a real, `noindex` 404 with the Content Security Policy header. The local Worker preserves query strings on clean-URL redirects and serves the extension aliases with 301 and the built-in trailing-slash redirect with 307. Route traversal through the normal links produced no failed local assets, browser errors or console errors. |
| Five calculators | Design & Build preserves the selected package across categories and rejects empty area. Civil conversion uses square feet to m² before rounding. SPC enforces the 300 kps minimum in both area units, and changing a tone leaves the rate unchanged. Epoxy and plaster minimums remain indicative, L-Box uses linear units, PVC retains its own rate, and aircond enforces integer counts and starting-only relocation quotes. Invalid estimates disable their handoff links until corrected. |
| Keyboard and responsive behavior | Skip-to-content focuses the main landmark. Mobile navigation opens by keyboard, closes with Escape and resets on desktop resize. Gallery filtering and FAQ disclosure respond to keyboard input. The 390 px pages load their images and fit the viewport. Reduced-motion mode suppresses parallax. |
| Enquiries | The coverage form transfers location and service. Estimate imports preserve rate, tone, location and branch when requested. A separate quote uses its own context. The form validates phone and consent before preparing the editable WhatsApp message and provides a visible link if the popup is blocked. The test intercepts WhatsApp navigation and sends no message. |

The first pass found that the mobile menu retained its open state after switching to desktop and that an estimate located in Semporna targeted HQ. The fixes align the JavaScript breakpoint with the desktop header, direct Semporna estimates to the Semporna number, and restrict draft imports to the explicit calculator handoff so later enquiries keep their own location and service. The regression cases passed in both previews.

The final visual spot checks confirmed the civil range on one line and the coverage locator icon at 1024 px, plus the homepage inset and wide layout at 875, 1920 and 2560 px. [Civil and coverage captures](../qa/final-spot/routes/capture.json) · [Homepage captures](../qa/final-spot/home/capture.json)

Run `npm run build` and `npm run test:browser` to reproduce the Node preview checks. To check a running local Wrangler preview, set `PLAYWRIGHT_BASE_URL` to its URL before running the same browser command.

## Revised 20-page site

All 20 unit tests passed. The 17 Playwright cases passed against the revised Node preview and against the Cloudflare Workers local runtime with the final stylesheet. The browser runs used headless Edge and included 20-route traversal, content image uniqueness within each page, public copy, canonical and structured data, valid anchors, clean URL handling, mobile layout, and browser error checks. Both retired service URLs redirect with HTTP 301 to their active destinations. The revised error page returns an actual HTTP 404.

- Partition and Siling expose separate calculators and send the corresponding service in quotation drafts. The six calculators preserve the approved rates, measurement units and minimums.
- The floor tabs and calculator selectors stay synchronized. Browser checks loaded all four SPC tones and all four epoxy finishes and confirmed the image loading state before completion.
- The services menu exposes all thirteen destinations with hover, touch and keyboard navigation. The service flip cards reveal reachable links with keyboard and touch without navigating on a flip.
- The two live Google Maps embeds on the contact page loaded from Google, with each query redirecting to a 200 embed document. The WhatsApp handoff remained intercepted during form testing.
