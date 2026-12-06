# Revised site — independent visual and browser review

The revised 20 routes were checked in a real Edge browser at 390, 768 and 1440 px. `qa/revision-visual-test.mjs` recorded 200 responses, no document-level horizontal overflow, no broken images after forcing lazy loads, and no uncaught page errors at those widths. Captures for home, services, flooring, coverage, contact and the new detail pages are in `qa/revision-final/`; sampled desktop, tablet and phone compositions were visually inspected. This is a sampled responsive review, not an exhaustive device or accessibility audit.

## Interaction checks

- Mobile services dropdown: keyboard Arrow Down opens it and moves focus to its first item; Escape closes it.
- Flooring: epoxy tab reveals its panel and updates the room preview; switching back to SPC and selecting Gelap updates both preview and calculator tone.
- Geographic map: two origin markers and 15 routes present; reduced-motion browser reports no route animation. Normal motion reports the `coverage-route` animation. Attribution links are present.
- Service gallery: a mobile card flip opens its back, updates `aria-expanded` and `aria-hidden`, and exposes the service link.
- No WhatsApp message was sent; external WhatsApp navigation was intercepted.

## Image and map investigation

Some full-page screenshots initially showed dark blank service cards. A scrolled in-viewport capture (`qa/revision-final/scrolled-card.png`) shows the Full Renovation card image rendering normally; the image decoded at 768 px and was visible. This is a full-page capture/compositor artifact, not a reproduced in-viewport defect. Other independent in-viewport checks also showed cards rendering.

Both Google Maps iframes were scrolled into view and loaded: each returned HTTP 200 after Google redirect and rendered map tiles (`qa/revision-final/map-embed-0.png` and `map-embed-1.png`). External map fallback links are present. This verifies loading during this test, not the accuracy of Google's selected business location or future third-party availability.

A final targeted review of `qa/revision/astra/21-map-label-{home,hubungi,liputan-sabah}-390.png` confirms both origin labels are readable and attribution fits in all three 390 px map placements. Astra’s `map-label-check.json` also records 360, 390 and 768 px checks with no overflow.
