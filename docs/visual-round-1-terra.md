# Visual comparison — round 1

Baseline: `qa/round-1` Playwright captures; 1024 px reference comparisons for 00, 01, 03, 04, 06, 08–13; responsive captures inspected for home at 390, 768 and 1920 and contact at 390. These captures predate the body `data-page` correction, so recheck page-scoped styling before treating spacing/type differences as current. Comparison is visual, not an interaction or accessibility certification.

## Priority 1 — content obscured or misleading

1. **Home inset blocks content:** at 1024 the overlaid interior image covers the end of the introductory copy; at 768 and 1920 it covers part of a hero CTA. In `00-web-390.png` the inset is clear. Anchor the inset within the photo region or reserve dedicated space across desktop/tablet widths; preserve its gold frame and concept label. `00-comparison.png`, `00-web-768.png`, `00-web-1920.png`.
2. **Renovation inset also intrudes on hero copy:** `04-web-1024.png` shows the inset layered over the description. Apply the same separation and test all split-hero variants.
3. **Contact map labels collide on phone:** `12-web-390.png` places “Kota”, “Kinabalu” and “Semporna” beneath and across the map in a confusing cluster. Keep each name adjacent to its pin or use a simple two-item legend at this size.
4. **Privacy draft status and section structure differ:** `13-comparison.png` omits “Draf kandungan untuk semakan syarikat”; sections 03 and 05 differ from the approved draft. Restore the draft notice and approved copy, while retaining only implementation details that are verified and intentionally approved.

## Priority 2 — shared visual treatment

5. **Header switches to hamburger at the 1024 reference width**, while the approved header shows all five links and the quotation CTA. Restore desktop navigation at this width if it fits; preserve an accessible mobile menu at 390. Seen on all 1024 captures.
6. **Gold outline icons become very dark on navy** in the interior, renovation, hotel and privacy bands (`03`, `04`, `06`, `13`). Use a suitably light gold variant/treatment for icons on navy; retain contrast and line detail. Footer location icons are similarly dim.
7. **Home mobile gallery reserves a large blank row** between the thumbnails and closing CTA (`00-web-390.png`); remove the unused grid height after responsive rearrangement. The gallery itself remains legible and both map pin labels fit at 390.
8. **Services overview loses reference card icon hierarchy:** `01-comparison.png` replaces the four prominent side icons and six bordered support cards with text-heavy cards and a horizontal strip. Restore the four supporting gold pictograms and distinct six-card support grid in markup/layout if the design target calls for matching the reference.
9. **Home map and hero retain their key imagery**, but hero copy, button placement and header breakpoints need correction before assessing composition. The gold map/pins, navy contour background, gallery labels and footer wave are present in the desktop comparison.

## Per-page observations

- **Interior (`03`)**: warm living-room hero and asymmetrical gallery match the intended subject; ensure gold icons remain visible in the navy scope band.
- **Renovation (`04`)**: correct warm lounge and unfinished-room inset, gallery and navy process section; fix inset overlap and dark icons.
- **Hotel (`06`)**: bedroom hero, six tiles and three labelled concept images present; planning band icons are dark against navy.
- **Inspiration (`08`, `09`)**: six concept cards, disclaimer, single-bungalow image and secondary gallery present. Use full-sized comparisons again after page CSS correction for card scale and spacing.
- **About (`10`)**: architectural desk image is present; credibility treatments appear as thin chips rather than the requested prominent navy three-panel band. Verify the final page-scoped styling and restore the band if still absent.
- **Coverage (`11`)**: gold Sabah map and two branch labels are present. Compare at narrow sizes in round 2; only the home map has been visually inspected at phone width here.
- **Contact (`12`)**: form and office cards stack cleanly at 390, aside from the map label collision; inspect form interaction separately.
- **Privacy (`13`)**: image, sidebar and numbered sections present; draft notice and section copy require correction as above.

## Follow-up

Re-capture after `data-page` and markup changes. Round 2 should check each corrected issue at its original viewport and sample all 17 pages at narrow widths. Round 3 should verify final regressions with fresh screenshots; these first-round screenshots alone cannot establish final fidelity.
