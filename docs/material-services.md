# Materials, Plumbing And Logo — 8 December 2026

The new service page is `/servis/tiles-marble-granite`. It is linked from the service menu, home/service cards and SPC/epoxy page. Existing plumbing page `/servis/paip-pam-tangki` now includes a seven-row labour-price table and calculator.

## Approved Rates

The owner explicitly selected **Poster 1** because the two supplied flooring posters contain conflicting rates, not equivalent unit conversions.

| Work | Labour rate |
| --- | --- |
| Standard floor tiles | RM4.50–7/kps |
| Large floor tiles | RM6–9/kps |
| Marble | RM10–16/kps |
| Granite | RM10–18/kps |
| Tile skirting | RM5–8/linear foot |

Metric input uses exact area/length conversion factors. Switching to skirting changes the label and available units. Materials, adhesive, grout, demolition, levelling, repairs and waterproofing are separate. Porcelain, mosaic and terrazzo are offered by quotation without invented rates.

| Basic domestic work | Labour per job/unit |
| --- | --- |
| Repair leaking pipe | RM80–180 |
| Install new pipe | RM150–350 |
| Install water pump | RM200–450 |
| Install water tank | RM400–850 |
| Install tank and pump together | RM550–1,000 |
| Replace tank float | RM120–250 |
| Site inspection | RM50–80 |

These are the owner's supplied indicative ranges, not an independently verified Sabah tariff. Equipment, materials, parts, electrical wiring and additional work are separate. Pipe length and equipment capacity are assessed at the site. The combined tank/pump option is one set; inspection is not automatically added. Industrial systems require a separate quote.

## Logo And Imagery

Three samples were generated with the built-in ImageGen tool: **Puncak Kinabalu**, **Monogram TK**, and **Bumbung Moden**. The owner selected **Puncak Kinabalu** for the website. The approved wordmark appears in the header/footer, with the matching extracted emblem used as the favicon and schema logo.

Original transparent samples and navy preview PNGs are saved in [logo-options](logo-options). The production lockup is [brand-puncak-kinabalu.webp](../public/assets/brand-puncak-kinabalu.webp). The four new flooring photographs have lossless WebP exports at 1536, 1024 and 640 pixels. The build needs only committed production assets, not the original generation folder.

Full prompts, source identifiers, tool mode and selected logo are recorded in [material-assets.json](material-assets.json). The optional preparation script is `scripts/prepare-material-assets.mjs <generated-images-directory>`.

Company Registration No: **381365-U** appears in the shared footer and organization structured data.

## Verification

All 33 unit tests passed. The 31-test browser regression run passed 30 initially; the coverage enquiry test caught an unintended default-service change caused by prepending the new tile service. Restoring the original service order fixed it, and all three related menu, card and coverage tests passed on rerun. The new calculator tests cover all twelve rates, exact metric conversion, area-to-length changes, positive whole plumbing counts, disabled invalid enquiry links, recovery and 320px page width.

Sol checked the new calculator flows. Terra inspected both pages at 390, 768, 1440 and 2560 pixels; all images loaded and no page overflow was found. The desktop footer was then corrected to place each branch name above its telephone number, and rechecked at 768, 1440 and 2560 pixels. Astra independently reviewed the rates, unit rules, labour scope, routes, versioned imports, logo and registration wiring without finding a significant defect. Local screenshots are retained under ignored `qa/material-review`.
