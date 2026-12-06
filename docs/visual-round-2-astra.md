# Visual comparison 2

Compared the rebuilt site against every approved PNG in the seventeen `qa/round-2/NN-comparison.png` files. Also inspected the native civil, flooring and home captures at full resolution. Both branch photos, curved photo closing sections, contour texture, service icons and privacy icons are now present where expected. Desktop navigation remains visible in all seventeen images.

| ID | Captured height at reference width | Second comparison |
| --- | ---: | --- |
| 00 | 1736 | Home gallery now aligns at its lower edge. Coverage and service rows are considerably shorter than round one. Gold eyebrow exceeded its background, main-photo caption met the curve, coverage heading and footer brand were undersized. |
| 01 | 1759 | Correct support tiles, gold service icons, corner decoration, card hierarchy and hospitality band. Support CTA and closing are deeper than the approval. |
| 02 | 1900 | Plans/CTA photograph and gold step medallions restored. The functional form has additional fields, notes and second contact action. Package and hero photographs differ in viewpoint. |
| 03 | 1536 | Four icon/number rows, unequal photo gallery, side-by-side navy scope groups and ivory closing match the approved structure. Source uses a wider dominant lounge and heavier type. |
| 04 | 1637 | Each scope column and the four light process cards are present. Renovation inset touches the lead at 1024. |
| 05 | 1891 | Paving crew and four material cards are correct. The navy headline and lead cross the gold seam into the photograph and lose contrast. The functional result's longer terms push the lower section downward. |
| 06 | 1552 | Hero, scope cells, three-photo gallery and dark operations band line up closely. Third gallery subject and hero line breaks differ. |
| 07 | 1679 | Three calculators, three process steps, three quote services and photographed closing all appear. Lower cards use longer content and the top photo subjects differ in two cases. |
| 08 | 1536 | Two-column gallery, active filter and navy CTA restored. Live photos crop differently from the approved samples. |
| 09 | 1702 | Exterior, design principles, navy metadata, both interior photos and three related cards are present. Cover roof is cropped and related cards occupy more height. |
| 10 | 1683 | Navy credentials, four service photos, value strip, photographed branch cards and navy CTA appear. Branch addresses and descriptive details require extra height. |
| 11 | 1536 | Hero map and two branch photos are present. The locator uses text fields without the approved large map illustration; generic closing treatment differs from the centered navy button. |
| 12 | 1751 | Visually distinct illustrated branch cards and consent/form column present. On the 390px version the two supplementary map labels ran together. |
| 13 | 1573 | Draft ribbon, four sidebar icons and five right-edge icons present. Actual privacy copy is longer in rows 3 to 5. Hero subject differs. |
| 14 | 2153 | Flooring product image and text columns no longer overlap. Heading/lead meet the hero photograph on the right. Rate field truncates its unit at 887px. Price selection, four swatches, four accessory illustrations and four epoxy cards are present. |
| 15 | 2166 | All five finish samples, selected PVC tab and seven alternate rates present. Lower room illustration is a close-up. Extra form content and accessible table targets add significant height. |
| 16 | 1822 | Selected navy card, 3-unit stepper, single-line example range, FAQ and photographed closing appear. Additional result notes and enquiry action extend the page. |

The standard width is 1024 px. Flooring was measured at 887 and partition at 948. All listed heights are capture dimensions and include the capture viewport's minimum height.

## Corrections for the third capture

- Redrew the civil photo curve to track the diagonal sweep around the paving copy. Changed the flooring photo boundary, narrowed its copy and expanded the rate control. Moved the renovation inset away from the lead. Protected tablet typography on all split heroes.
- Expanded the homepage eyebrow to its actual text width. Lifted the main-photo concept label clear of the curve. Increased the two-line coverage title, added its gold rule, increased the closing heading and tightened the closing group.
- Increased the footer brand and branch-phone size, brightened gold icons on dark surfaces, gave WhatsApp a white glyph on a green circle, and aligned the newly added FAQ icons at the start of their rows.
- Replaced the cramped mobile contact-map labels with distinct one-line legend entries. At 390 px they occupied two 19px-high boxes whose top edges were 22.4 px apart.
- Checked the new CSS using Chromium on all seventeen local routes at twelve widths (360, 390, 651, 768, 820, 875, 887, 948, 1024, 1440, 1920, 2560). No horizontal overflow was detected. For every non-space character in hero headings and leads, checked the character centre against the rendered photo/inset hit area. All 204 route/width combinations passed.

The next captured build is required to confirm these refinements visually.
