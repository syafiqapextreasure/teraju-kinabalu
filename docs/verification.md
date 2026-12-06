# Verification and implementation notes

Review date: **7 December 2026 (Asia/Singapore)**.

## What was implemented

- Seventeen prerendered pages with a consistent header/footer and page-specific compositions.
- Navy, ivory and gold palette; curved photo masks, gold heading flourishes, footer wave, contour imagery and Sabah coverage artwork.
- Distinct service hero photographs, enhanced concept images, specific service/material icons and visible concept labels.
- Locally served Libre Baskerville and Inter with responsive typography. Body text reaches 22px at 1920px and 24px at 2560px. Larger display/intro text scales separately.
- Five poster-reference calculators with compatible units, invalid-input handling, minimums and editable WhatsApp enquiry summaries.
- SPC tone choices, four epoxy types, five PVC choices and partition/plaster/L-Box variants.
- Reduced-motion-aware parallax, image hover, icon motion, smooth scrolling and supported-browser page transitions.
- Server-rendered metadata and business/service/breadcrumb structured data, sitemap, robots, clean routes and real 404 responses.

## Three visual comparison rounds

Astra, Terra and Sol reviewed actual browser captures against the approved PNGs. Native reference widths were 1024px, 948px for ceiling and 887px for flooring. The third round included all 17 routes at 390px, plus tablet and wide-screen samples through 2560px.

| Round | Findings and corrections |
| --- | --- |
| 1 | Restored route-specific styles and desktop navigation; corrected flooring overlap, gallery proportions, branch imagery, missing closing photographs, service icons and privacy draft notice. |
| 2 | Corrected civil/floor hero overlaps, renovation inset, clipped concept label, mobile map legend, navy icon contrast and enlarged wide-screen text. |
| 3 | Verified the corrections; fixed a narrow 875px inset edge case, civil range wrapping, coverage locator decoration and an empty mobile gallery grid row. Final targeted screenshots verified these changes. |

Detailed reports: [Astra 1](visual-round-1-astra.md), [Astra 2](visual-round-2-astra.md), [Astra 3](visual-round-3-astra.md); [Terra 1](visual-round-1-terra.md), [Terra 2](visual-round-2-terra.md), [Terra 3](visual-round-3-terra.md); [Sol 1](visual-round-1-sol.md), [Sol 2](visual-round-2-sol.md), [Sol 3](visual-round-3-sol.md).

[Open the 17 side-by-side comparisons](comparisons/README.md). The approved artwork is on the left and the website is on the right. Original screenshots and final targeted evidence also remain in the local workspace's ignored `qa` directory.

This is a close implementation of the design family, **not a pixel-identical reproduction**. The generated references do not contain source fonts, layered assets or layout measurements. Enhanced photographic details/crops, small decorative shapes and exact font outlines differ. Working calculators include additional fields, validation and estimate assumptions, so those pages are taller than their static artwork. Responsive layouts deliberately reflow to preserve readable text and controls.

## Functional validation

- All **17 pricing unit tests passed**: approved examples, conversions, minimum areas/charges, malformed inputs and enquiry details.
- The **12-case Playwright suite passed on both the local preview and Cloudflare's local Workers runtime**. This includes Terra's grouped ten-check adversarial test. See [functional QA](functional-qa.md).
- All 17 routes were checked for metadata, crawlable internal links, valid anchors, missing images, client errors and horizontal overflow.
- Invalid and zero quantities, fractional aircond units, SPC minimum area, linear L-Box units, PVC minimum handling, category changes and rate/tone selection were exercised.
- Browser testing found and fixed the mobile-menu resize breakpoint, Semporna calculator routing and stale estimate imports into unrelated enquiries.
- Query strings and messages containing HTML-like text remain text. Consent and invalid-phone checks prevent preparing invalid submissions. WhatsApp navigation was intercepted during tests; no message was sent.
- Reduced-motion, keyboard navigation, gallery filtering and FAQ disclosure were exercised.
- Cloudflare Wrangler dry run passed. Its local runtime accepted all 33 explicit redirect rules and four header rules. Clean pages returned 200, unknown pages returned 404, `.html` redirects returned 301 and directory-slash normalization returned 307.
- Dependency audit after upgrading Sharp: **zero known vulnerabilities reported** at the review date.

Testing used Chromium/Edge on Windows and Cloudflare's local Workers runtime. Responsive browser emulation is not physical-device testing across every Safari/iOS/Android version.

## Deployment and content boundaries

The GitHub repository contains the deployable source and compressed production assets. Actual deployment to the owner's Cloudflare account remains a separate installation step. Set the final `SITE_URL` during the build to keep canonical and sitemap URLs correct.

The enquiry flow opens WhatsApp with a prepared message and does not store leads in a server database. The privacy page retains the approved company-review draft notice and stays out of the search sitemap. Poster rates are reference estimates, not a promise of current prices. Concept pictures, including office illustrations, are labelled and should not be presented as completed projects or exact office photographs. Registration statements follow the owner's information; no registration grades, IDs, reviews or years of experience were invented.
