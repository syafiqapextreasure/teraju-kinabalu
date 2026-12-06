# Round 2 design comparison

Captured 17 approved desktop widths, 17 phone views at 390 px, and eight tablet and large-desktop views for home, Design & Build, contact and flooring. All 42 captures returned HTTP 200, loaded their images and stayed within their viewport widths. The visual review also checked internal overlap, which the document width measurements cannot detect.

[Comparison index](../qa/round-2/index.html) · [Montage](../qa/round-2/montage.png) · [Measured captures](../qa/round-2/capture.json)

| Page | Round 2 observation |
|---|---|
| [Design & Build](../qa/round-2/02-comparison.png) | Restored `Jenis binaan` and `Pakej`, desktop nav and the architectural closing image. The form is easier to scan, and the page dropped from 2149 to 1900 px. Both selectors and the estimate amount fit at 390 px. |
| [Kejuruteraan Awam](../qa/round-2/05-comparison.png) | The revised hero keeps the intended two-line title, but the right ends of the title and first two description lines sit over the photograph. Keep the whole text block on ivory. The demo range wraps at the en dash on desktop. Both numbers and the unit are still readable. |
| [Servis Sokongan](../qa/round-2/07-comparison.png) | The centered navy message and new right-side image in the closing band follow the reference. The options within the three service cards are still presented as lines of text. The dedicated poster estimate notice is absent beneath the three-step flow. |
| [Lantai SPC & Epoxy](../qa/round-2/14-comparison.png) | The product photograph and price information are now separate and legible. The compact hero still places the last characters of the heading and first description line over the photo at 887 px. The rate selector narrowly clips its last `s` at that width and is fully legible at 390 px. The outdoor-use label under Epoxy UV Topcoat is visually absent. |
| [Partition & Siling](../qa/round-2/15-comparison.png) | The category and material controls are visibly separate, and both fit at 390 px. The three category tabs and the PVC cards fit at 948 px. The reference table photo still shows a much wider ceiling context than the live crop. |
| [Servis Aircond](../qa/round-2/16-comparison.png) | The selected navy tile, differentiated service icons, visible plus/minus buttons and closing image are restored. The estimate range fits one line at both reviewed widths. The stepper and calculation button fit within the mobile card. |

The desktop navigation and footer contact row are visible at each approved width. Round three should check the civil and flooring hero edges after the contrast correction, then confirm the full desktop and mobile set before interaction checks begin.
