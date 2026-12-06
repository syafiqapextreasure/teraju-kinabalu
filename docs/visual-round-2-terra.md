# Visual comparison — round 2

Evidence: fresh Playwright captures in `qa/round-2`; all 17 routes inspected at 390 px using contact sheets, plus desktop comparison captures and home at 768 and 1920. This is visual inspection of captured states; interaction testing is separate.

## Remaining priority fixes

1. **Renovation desktop inset overlaps the subtitle.** In `04-comparison.png` at 1024 px the unfinished-room image covers the end of “kediaman”. Move the inset into the photo or reserve text width. Home CTA overlap from round 1 is resolved at the inspected sizes.
2. **Contact mini-map labels still collide on mobile.** `12-web-390.png` shows “Kota” on one line and “Kinabalu Semporna” together below the map. Place separate labels by their pins or replace them with an accessible two-item legend. The full coverage page and home map are legible at 390.
3. **Hero image label clips at curved edge.** The home photo’s “Visual konsep” pill touches/is cut by the lower curved boundary at 1024 and 768 (`00-comparison.png`, `00-web-768.png`). Move it inboard and above the curve. Confirm all curved image labels at each breakpoint.
4. **Gold icons on navy remain too dark**, particularly process and scope icons on build, interior, hotel, about, selected aircond tile and footer location/WhatsApp glyphs. Examples: `02-web-390.png`, `03-web-390.png`, `06-web-390.png`, `10-web-390.png`, `16-web-390.png`. Use a bright gold or light variant on dark surfaces; retain the icon shapes.
5. **Extra gallery whitespace remains on phone:** home and interior galleries have noticeable blank space below their final thumbnail before the next section (`00-web-390.png`, `03-web-390.png`). Reduce reserved grid height after the mobile stack.

## Changes verified in these captures

- Desktop navigation and active underline are present at 1024; mobile header remains compact with a menu button.
- Home’s inset no longer hides the visible CTA at 768/1024; all four service rows, two map labels, concept images and footer contacts are present.
- Services overview now has distinct gold pictograms and six support cards; about now has its navy three-part credentials band and branch concept photos. Contact branch cards show concept-labelled photos.
- Privacy has the visible draft label and five numbered sections; inspect copy and operational accuracy separately.
- At 390 all 17 screenshots show their main content in a single readable flow. Images and concept labels are present, with no obvious whole-page horizontal clipping in these captures. Calculators, results and important notices are visible, though screenshots do not verify interaction.

## Page groups inspected at 390

- 00–03: home, services, building calculator, interior; home/interior whitespace and dark icons noted above.
- 04–07: renovation, pavement, hotel, support; content stacks, with dark hotel planning icons.
- 08–11: inspiration listing/detail, about, coverage; cards, concept disclaimers, two branch pins and labels visible.
- 12–16: contact, privacy, flooring, partition/ceiling, aircond; contact mini-map defect and selected dark icon noted above. Flooring and ceiling choices, calculator panels and notices are visible.

## Round 3

Re-capture after fixes and recheck the five issues above at their exact viewports; then sample the shared header/footer, 17 mobile routes and main desktop pages for regressions. Check labels and contrast at actual display size. Do not infer interaction success or perfect reference fidelity from screenshots alone.
