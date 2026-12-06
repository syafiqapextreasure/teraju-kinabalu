# Visual comparison 1

Reviewed all 17 side-by-side images in `qa/round-1/NN-comparison.png`. The left side is the approved PNG. The right side is the browser capture at the PNG's actual width. The widths are 1024 px for fifteen routes, 887 px for flooring and 948 px for partition. Initial findings below describe that captured build.

## Shared findings and corrections

- The menu collapsed on every reference-width screenshot, including home. Desktop navigation is restored from 875 px using a compact version of the same horizontal brand/navigation rail.
- The built HTML omitted the body page ID. Page-specific styling was therefore dormant on every screenshot, including the homepage navy hero button, dark credentials on About, selected aircond card, renovation step cards and dark inspiration closing strip. The build owner restored the ID for the next capture.
- Home measured 1,969 px against 1,536 px. Its services occupied 285 px, coverage 383 px and gallery 444 px. Shortened the service rows, set the map area to the approved wider ratio, and matched the main gallery image to the combined height of the two right images. The left gallery image had extended past the right stack.
- The roof and brand are recognisable. Footer utility links lengthen the navy surface and the first round wrapped the second branch onto a separate line at the two narrower desktop sizes. A compact horizontal footer treatment retains both branches, the additional links and the gold wave.
- The editorial serif, warm photography and colour hierarchy match the design family. The approved PNGs use a heavier and more compressed display face than the rendered Libre Baskerville. The new CSS increases gold numeral weight and result scale, strengthens the corner ribbons, and retains readable body and controls.
- The calculator kept its two-column shell but introduced large vertical gaps between labels and controls and carried extra output notes. Inline desktop labels, tighter spacing and stronger values restore hierarchy. Longer disclaimer, alternate form link and accessible control height contribute to remaining differences in page length.

## Route findings at original reference width

| Route | First browser height | Visual finding |
| --- | ---: | --- |
| Home | 1,969 | Hero inset exists but overlaps the end of intro on this capture. Eyebrow wraps, main button appears gold, right-photo baseline lacks its lift. Missing body ID activates the intended route-specific treatment once restored. |
| Services | 1,720 | Four photos and icon-backed cards are present. Credential and support presentation too shallow, ribbon barely visible, CTA wraps unnecessarily. |
| Design & Build | 2,149 | Package cards are recognisable. Vertical calculator and extra FAQ delay navy process section. Process medallions too faint and closing plan photograph absent. |
| Interior | 1,665 | Correct numbered list and lounge gallery. Right image stack shorter than main image. Scope band missing left-title/right-box arrangement. |
| Renovation | 1,588 | Correct inset and gallery. Six scope items and four cream step boxes lose their intended layout and fill without the route ID. |
| Civil | 1,926 | Excellent paving subject correspondence. Hero split and calculator too tall relative to other features; oversized pale lower form area. CTA colour and exact sweeping S curve require subsequent review. |
| Hotel | 1,563 | Scope and gallery order recognizable. Lower gallery too shallow, including bathroom, and navy operations section lacks the strong grouping and gold icon presence. |
| Support | 1,678 | Layout and categories correct. Step band lacks visual emphasis and gallery/photo content differs from the approved subjects. Missing image at closing. |
| Inspiration | 1,548 | Strong gallery correspondence. Thin corner ribbon and ivory closing strip differ from approval. Dark closing strip is supplied by route-scoped rules. |
| Bungalow detail | 1,736 | Exterior crops into upper roof and appears darker. Information/twin gallery/related order correct. Extra height appears in the principles block and closing section. |
| About | 1,661 | Credential strip lost dark background. Values too deep, branches lacked photographs. |
| Coverage | 1,401 | Strong map/labels. Branch images absent, locator form lacks leading icon, generic closing CTA has the wrong hierarchy. |
| Contact | 1,755 | Form and branch details are live in the intended column order. Contact cards lack curved image crops and overemphasise plain navy. |
| Privacy | 1,510 | Sidebar and numbered rows recognisable. Missing right-edge row icons and draft tag from visual reference. Rendered text reflects actual data handling. |
| Flooring | 2,465 | Product two-column structure, four swatches, four accessories and four epoxy cards present. Hero and calculator unnecessarily deep, support/rate icons visually lighter. |
| Partition | 2,304 | Five samples correct. Result panel is deep, photo beside price table mostly generic ceiling close-up, footer wraps. |
| Aircond | 1,857 | Technician matches subject. First card lacks selected navy surface, total wraps, CTA photograph absent. |

CSS changes are in `public/css/site.css`. HTML and asset changes are tracked by their respective owners. Round two must use a fresh build and compare its new screenshots before making visual acceptance claims.
