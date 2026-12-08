# Website specification — December 2026 revision

Teraju Kinabalu (M) Sdn. Bhd. provides Design & Build, Interior Design, Full Renovation, civil engineering, hotel renovation, flooring, partition, ceiling, plumbing/pumps/tanks, cabinets/wardrobes, aircond and window tinting throughout Sabah. Company Registration No: 381365-U is supplied by the owner and displayed in the footer and organization schema. The owner states the company is registered with CIDB Malaysia and PUKONSA and has Bumiputera status. No contractor grades, customer statistics or completed-project claims are invented.

## Sitemap

| Page | Clean route | Main interaction |
| --- | --- | --- |
| Utama | `/` | Sixteen photographic service cards, coverage map, enquiry CTA |
| Semua Servis | `/servis` | Sixteen service cards with hover/touch detail flip |
| Design & Build | `/servis/design-build` | Construction package calculator |
| Interior Design | `/servis/interior-design` | Space planning, finishes, cabinetry scope |
| Full Renovation | `/servis/full-renovation` | Scope, process, gallery and FAQ |
| Kejuruteraan Awam | `/servis/kejuruteraan-awam` | Four pavement options and calculator |
| Mengecat & Repainting | `/servis/mengecat` | Dulux / ICI and Nippon interior/exterior surface-area calculator |
| Renovasi Hotel | `/servis/renovasi-hotel` | Hotel rooms, lobby, corridors and renovation scope |
| Kedai & Restoran | `/servis/renovasi-kedai-restoran` | Shop, restaurant and cafe interiors; Hainanese/seafood calculator |
| Food Court & Kios | `/servis/food-court-kios` | Fixed 12-stall construction baseline and monthly rental scenarios |
| Lantai SPC & Epoxy | `/servis/lantai` | Exclusive tabs, eight room previews, floor calculator |
| Tiles, Marble & Granite | `/servis/tiles-marble-granite` | Five labour rates, area/length calculator and material images |
| Partition | `/servis/partition` | Four partition materials and independent calculator |
| Siling | `/servis/siling` | PVC, plaster and L-box calculator |
| Paip, Pam & Tangki | `/servis/paip-pam-tangki` | Seven domestic labour rates and quantity calculator |
| Kabinet & Wardrobe | `/servis/kabinet-wardrobe` | Custom cabinet/wardrobe scope and quotation |
| Aircond | `/servis/aircond` | Service/installation calculator |
| Tinted | `/servis/tinted` | Property types, film selection and quotation |
| Inspirasi | `/inspirasi` | 25 unique images; residential, interior, hotel, commercial and civil filters |
| Banglo Moden | `/inspirasi/banglo-moden` | Design inspiration detail |
| Tentang Kami | `/tentang-kami` | Company credentials and two Google Maps locations |
| Liputan Sabah | `/liputan-sabah` | Geographic map, town selection and branch maps |
| Hubungi | `/hubungi` | WhatsApp enquiry preparation and branch maps |
| Privasi | `/privasi` | Draft privacy information; noindex |

`/servis/sokongan` permanently redirects to `/servis`. `/servis/partition-siling` permanently redirects to `/servis/siling`; the latter links to the new Partition page. Legacy `.html` URLs redirect to clean routes.

## Shared visual system

Navy #061D49, gold #E5B83D, ivory #FBF7EE and champagne accents; shared logo, navigation, quote button, footer, decorative curves, gold rules and navy contour backgrounds. Self-hosted Libre Baskerville headings and Inter body text. Titles capitalize each word without changing existing acronyms. Body text grows with desktop width and remains readable on tablet and phone.

The Servis menu contains the hub and all sixteen service pages. A separate disclosure button opens the dropdown on touch and keyboard; desktop hover also works. Escape dismisses it. Masonry cards contain a direct service link and a disclosure control, with hover/keyboard/touch detail states and reduced-motion support. The owner selected the ImageGen Puncak Kinabalu logo from three samples; the exact approved lockup appears in the header and footer.

Photographs are not repeated within a page. New assets are lossless WebP with responsive hero variants. Image loading has skeleton, loaded and failure states; native images remain visible without JavaScript. The gallery remains inspiration rather than a claimed project record. Visible concept/source labels have been removed.

## Product and calculator behavior

All amounts come from the owner's supplied business materials. Totals are indicative; a final quotation depends on dimensions, materials, site conditions, access and scope. No new prices are invented for cabinetry, tinted or generic shop services.

- Tiles/stone: owner selected the first poster's labour-only ranges: standard tiles RM4.50–7/kps, large tiles RM6–9/kps, marble RM10–16/kps, granite RM10–18/kps; skirting RM5–8/linear foot. The conflicting second poster is not used. Area and length dimensions remain separate. Other materials request a quotation.
- Plumbing: domestic labour-only ranges per basic job/unit: leak repair RM80–180, new pipe RM150–350, pump installation RM200–450, tank installation RM400–850, combined tank/pump RM550–1,000, float replacement RM120–250, site inspection RM50–80. Materials, equipment, electrical and extra work are excluded. Inspection is a separate selection. No per-metre pipe rate or official Sabah tariff is implied.

- Restaurant renovation: Hainanese chicken rice RM280/kps (1,200 kps → RM336,000); luxury seafood RM350/kps (2,500 kps → RM875,000). Whole-project modern restaurant guidance starts at RM250,000, with scope assessed separately. Generic shop/restaurant choices request a quotation rather than inventing an area rate.
- Painting: Dulux / ICI interior RM4.00/kps, exterior RM5.20/kps; Nippon Paint interior RM3.50/kps, exterior RM4.70/kps. Calculate paintable surface area, not floor area. Major repairs, skim coat and special scaffolding are assessed separately. See [painting service and worker image details](painting-service.md).
- Food court: construction baseline RM1,200,000 for 12 stalls. Proposed rent RM3,000 per stall per month. Calculator accepts 0–12 occupied stalls and adjustable rent, separates fixed construction from gross rental, and identifies expenses/vacancy. Full occupancy at the proposed rate is RM36,000/month. No linear construction rate or investment return is promised.
- Luxury bungalow: the supplied swimming-pool architecture is featured in the Luxury Design card and inspiration gallery. Pool specification and scope are confirmed in the quotation.

- Construction: one-storey house from RM250/kps; bungalow Standard RM350, Premium RM420, Luxury dengan kolam renang RM650/kps; three-storey shop RM420/kps. Calculate total floor area across storeys.
- Pavement: interlocking 80mm RM110–140/m²; concrete 100mm RM95–125/m²; premix 50mm RM45–60/m²; premix with crusher run RM120–155/m². Large excavation, disposal, kerbs and drainage are separate.
- SPC: 4.5mm with 1mm foam, RM10.90 promotional or RM11.90 regular per kps; minimum 300 kps. Includes skirting, foam, profile ending and plastic sheet; colour-matched silicone and solid PVC skirting described.
- Epoxy: basic RM15–22, anti-slip RM18–25, UV RM22–30, decorative flake RM28–38 per kps; small-job minimum RM650. It does not replace waterproofing.
- Partition: gypsum RM18–25, moisture-resistant RM24–32, acoustic rockwool RM30–40, cement board RM28–38 per kps; small-job minimum RM650.
- Ceiling: flat plaster RM12–18/kps, L-box RM18–28/linear foot, decorative RM25–40/kps. PVC Standard RM9.90, Wood Grain RM11.90, Premium RM13.90, Fluted RM15.90, Soffit RM13.90 per kps. Plaster minimum RM650; PVC minimum confirmed by quotation.
- Aircond: ordinary service RM80–120, chemical wash RM150–250, install 1HP RM250–350, install 1.5HP RM300–400, removal/reinstallation from RM180 per unit. Installation is labour only; additional pipe/material/gas assessed separately.

Switching flooring tabs hides all inactive product content and keeps the calculator category synchronized. The furniture, windows, plants and camera remain consistent in the generated finish previews. Selections survive switching back to a category. Invalid quantities cannot create an estimate handoff. Units convert consistently; aircond quantity must be a positive integer.

## Coverage and enquiries

The map uses Sabah's sourced boundary and projected town coordinates, with gold animated arcs from Kota Kinabalu or Semporna. Arcs show service reach, not driving directions. Source attribution remains visible. HQ uses its complete-address Google Maps query. Semporna uses the owner-supplied approximate Taman Pelangi coordinate (4.4547, 118.5872), with a visible area-pin note. The full branch address is Lot A27, Lrg. 4, Taman Pelangi Type B Phase 9, 91308 Semporna, Sabah; it is not represented as a verified exact lot coordinate.

HQ WhatsApp: 016-8641233. Semporna WhatsApp: 013-8525688. Enquiry fields collect name, phone, project location, service, branch, budget and summary. The customer reviews and sends the prepared message inside WhatsApp. No backend submission or automatic message sending occurs. The original service calculators support session-storage handoff to the enquiry form. New commercial calculators prepare branch-specific WhatsApp links directly without sending.

## Delivery and search

Prerendered clean routes deploy to Cloudflare Workers Static Assets. Page-specific metadata, canonical URLs, social previews, business/service/breadcrumb schema, robots and sitemap are generated during build. Default canonical origin is the owner's current Workers domain; SITE_URL can override it. Google Maps is allowed through a narrow frame CSP. The privacy draft is excluded from sitemap indexing.
