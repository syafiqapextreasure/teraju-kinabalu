# December 2026 owner corrections

This revision implements the owner's 17 annotated requests on the existing navy, gold and ivory website. The site now has 20 pages, 12 independently presented services, six calculators and 18 inspiration images.

| Request | Implemented result |
| --- | --- |
| 1. Remove concept and source labels | No “visual konsep”, “visual concept” or poster wording in generated page content, image captions, metadata or customer estimate messages. Gallery copy remains inspiration. |
| 2. Capitalize titles | Heading words capitalized during HTML generation; existing acronyms retained. |
| 3. Main-service masonry | Both home and service hub show all twelve services with photographs and independently reachable destinations. Flip detail works on hover, keyboard and touch. |
| 4. Animated Sabah coverage | Geographic SVG boundary and projected town coordinates; gold animated paths originate from Kota Kinabalu or Semporna. Reduced-motion view is static. |
| 5. Service dropdown | Hub plus twelve service links, with hover, click, keyboard, Escape and mobile behavior. |
| 6. Sharp pavement photos | Concrete, premix and crusher-run images replaced with native 1536×1024 ImageGen assets and lossless WebP exports. |
| 7. No same-page image repetition | Automated route traversal checks unique content photograph URLs on every page. Brand marks and decorative icons are shared. |
| 8. Exclusive flooring tabs | Epoxy selection hides SPC information, swatches and inclusions; calculator fields follow the active product. |
| 9. Consistent room preview | Four SPC tones and four epoxy finishes retain the room, furniture, plants and camera framing. Active preview changes with the selection. |
| 10. Split partition/ceiling | Independent `/servis/partition` and `/servis/siling` pages, option catalogs and calculators. |
| 11. Three specialist pages | Dedicated Paip, Pam & Tangki, Kabinet & Wardrobe and Tinted pages, with unique hero images, scope, process and FAQ. |
| 12. Worker branding | Gold roof emblem and company name added to the navy aircond technician's shirt through ImageGen. |
| 13. Remove support page | Retired URL permanently redirects to the main service hub; it is absent from navigation and sitemap. |
| 14. Expand gallery | Four residential, six interior, four hotel and four civil images; filters have live result announcements. |
| 15. Branch Google Maps | Both supplied branch addresses embedded on About, Contact and Coverage, with links to open Maps. |
| 16. Wordmark rules | Short gold lines placed closely beside ENTERPRISE. |
| 17. Image skeletons | Loading shimmer, loaded state and failure state. Cached images resolve immediately and images remain visible without JavaScript. |

## Validation

- Build generates all 20 routes and custom 404. Retired routes and `.html` aliases redirect to current clean URLs.
- 20 unit tests passed, including calculator variants, conversions, minimum charges, invalid quantities and map identity/coordinates.
- 17 Playwright cases passed on the Node preview and again on Cloudflare's local Workers runtime using the final stylesheet.
- Route traversal found no repeated content photo URLs, missing local assets, broken internal links or JavaScript errors.
- Both Google Maps query frames redirected to actual embed documents returning HTTP 200.
- Astra measured all 20 routes at 11 widths from 360 through 2560 pixels, with no horizontal page overflow or hero-text/photo overlap in the final pass. It visually inspected 28 captures covering menus, masonry faces, flooring tabs, maps, new detail pages and loading states.
- The final visual pass fixed phone-menu column wrapping, cramped epoxy prices, uneven floor-preview framing and contact-map layout overflow.
- A final targeted check enlarged the map branch labels to an effective 16.1–21.4 px across nine home/contact/coverage cases at 360, 390 and 768 px, without clipped labels or page overflow. The contact map stacks vertically on phones.
- Wrangler dry-run succeeded and its runtime parsed all 47 redirect rules and four header rules. WhatsApp navigation was intercepted during tests; no messages were sent.

See [functional verification](functional-qa.md), [Astra visual review](revision-visual-astra.md), [Terra visual review](visual-revision-terra.md), [current specification and sitemap](website-specification.md), [asset dimensions/compression](revision-assets.json), and [geographic data provenance](map-data.md).

Reviewed captures: [service gallery](revision-previews/service-gallery.webp), [card details](revision-previews/service-detail.webp), [SPC panel](revision-previews/floor-spc.webp), [epoxy panel](revision-previews/floor-epoxy.webp), [Sabah coverage](revision-previews/coverage-map.webp), [phone menu](revision-previews/mobile-menu.webp), and [branch Maps](revision-previews/branch-maps.webp).

## Asset handling

Nineteen new or prepared 1536×1024 photographs were exported as lossless WebP. The natural SPC scene reuses its original source; seven ImageGen edits change its floor finish. Six new hero families include 640- and 1024-pixel responsive exports. Four sharper SPC swatches were extracted from the corresponding floor surfaces. PNG originals remain outside Git; production WebP assets are included.

The geographic map positions represent towns, with source coordinates rounded to whole minutes. Google Maps searches use the full branch addresses supplied by the owner; no unverifiable exact office-unit pin or company Place ID has been added. The artwork illustrates the offered services and is not presented as a certified record of completed projects.
