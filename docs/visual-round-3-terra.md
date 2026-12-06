# Visual comparison — round 3

Reviewed fresh `qa/round-3` desktop captures for all 17 routes against their approved visual references and all 17 mobile captures at 390 px. Home was also inspected at 768 and 2560 px. These are captured states; responsive coverage between the sampled widths and interaction behavior require separate checks.

## Earlier issues rechecked

- **Desktop navigation:** present with active underline at reference width; compact mobile menu remains visible.
- **Home inset:** text and CTA are clear at inspected 768, 1024 and 2560 widths. Home's image concept pill is within the curved photo at 768.
- **Renovation inset:** subtitle is unobscured at 1024 (`04-comparison.png`).
- **Contact mobile map:** separate Kota Kinabalu and Semporna legend items now fit under the map (`12-web-390.png`).
- **Privacy:** draft notice and five numbered sections are visible.
- **Services/about:** service pictograms, six support tiles, navy credential band and concept-labelled branch photos are present.
- **Images:** all 17 mobile pages and desktop images render the expected subjects, including newly added lobby, plaster-room and construction-frame images. Photos remain labelled as concepts.

## Remaining visual differences

- Some small gold icons on navy still appear subdued at phone scale, particularly the build process, interior scope and hotel planning icons (`02`, `03`, `06` mobile captures). Text labels remain visible. This is a cosmetic contrast concern; assess at actual device size before any further styling.
- Home and interior phone galleries retain some blank vertical space below thumbnails before the following section (`00`, `03` mobile captures). No content is hidden.
- The website is an implementation of the references with distinct generated imagery, real controls and naturally different page heights. These captures do not establish pixel-identical reproduction.

## Browser edge-case checks

`tests/terra-browser.mjs` passed ten checks in Edge against the local server: no document overflow or broken images on all 17 routes at 390 px after forcing lazy images to load; mobile menu Enter/Escape and focus, keyboard menu order, gallery filter and status, keyboard FAQ, zero flooring quantity invalid state, query-string markup injection, invalid-phone rejection, intercepted Semporna WhatsApp branch/message encoding, and reduced-motion parallax. External WhatsApp openings were intercepted; no message was sent. These tests do not cover every device, input combination or service.

A final three-item responsive spot check was requested after these captures: home at 875 px, pavement result and coverage location icon. Recheck against the final build before claiming those last adjustments are verified.

## Final-build spot checks

Fresh captures after the final CSS changes: `qa/home-875-final.png` shows clear hero copy, CTAs and concept labels; `qa/civil-390-final.png` shows the full estimate range inside its panel; `qa/coverage-390-final.png` shows location icons aligned above both branch headings. The independent browser suite was rerun against this build with all ten checks passing. The same checks also pass through the shared Playwright configuration (`tests/terra-browser.spec.mjs`).
