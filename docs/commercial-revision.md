# Company and commercial-service revision

Updated 7 December 2026 from the owner's supplied information and artwork.

## Business identity and location

- Public company name and shared logo lockup: **Teraju Kinabalu (M) Sdn. Bhd.** This includes page metadata, structured data, enquiry drafts and the air-conditioning worker's shirt.
- Semporna: **Lot A27, Lrg. 4, Taman Pelangi Type B Phase 9, 91308 Semporna, Sabah**.
- Map embeds and directions use owner-supplied **4.4547, 118.5872**. These coordinates identify the Taman Pelangi area; the visible note directs visitors to contact the branch for Lot A27 guidance. They are not represented as a surveyed unit location.

## Services and pricing

| Page | Change |
| --- | --- |
| `/servis/design-build#pakej-banglo` | Luxury Design now shows the supplied style of bungalow with a swimming pool. Pool specification and scope are confirmed in the quotation. |
| `/servis/renovasi-kedai-restoran` | New restaurant and shop service, with Hainanese chicken rice, luxury seafood and retail imagery. |
| `/servis/food-court-kios` | New 12-stall food court page with separate construction cost and monthly rental scenario. |
| `/inspirasi` | New commercial category and seven additional images, including the pool bungalow. |

Restaurant calculation: Hainanese **RM280/kps**, so **1,200 kps = RM336,000**; luxury seafood **RM340/kps**, so **2,500 kps = RM850,000**. Other shop and restaurant types require a scope-based quotation. The general restaurant starting figure of **RM250,000** is presented as a whole-project estimate, never an invented area rate.

Food court construction: **RM1,200,000 for all 12 stalls/kiosks**. Suggested rent: **RM3,000 per stall per month**. Full occupancy therefore produces **RM36,000 gross monthly rent** before expenses. Visitors can change rent and occupancy from 0–12; this does not change the fixed construction reference or imply guaranteed occupancy or net profit.

## Imagery

Eight assets were generated or edited with the built-in ImageGen tool. They are served in lossless WebP at 1536, 1024 and 640 px widths. Full prompts and source references are recorded in [commercial-image-prompts.json](commercial-image-prompts.json); dimensions, sizes and production paths are in [commercial-assets.json](commercial-assets.json). Original PNG files remain in the local ignored `assets/raw` directory.

## Validation

- Static build: 22 pages plus a 404 page.
- 27 unit tests passed, covering original and commercial calculations.
- 16 existing browser regression tests and 7 commercial browser tests passed locally.
- Astra reviewed company identity, public imagery, maps, navigation and responsive branding at 360, 875, 1024, 1920 and 2560 px.
- Terra reviewed new commercial pages, pool package and contact layout at 390, 768, 1440 and 2560 px.
- Corrections included map-note contrast, footer button clearance, readable commercial fact labels, natural text flow for the restaurant starting-price note and wider calculator fields on tablets.

Local browser evidence is stored under ignored `qa/brand-review` and `qa/commercial-terra`. No enquiry messages were sent during testing.

## Returning-visitor calculator fix

The original stable JavaScript URLs allowed browsers to retain the pre-commercial bundle for an hour while showing newly deployed HTML. A regression with that stale entry point reproduced the frozen RM336,000 result. Builds now assign a content revision to the entry point, every imported module and the stylesheet; legacy script/style URLs must revalidate. Both commercial calculators are checked with stale unversioned scripts simulated.

The restaurant calculator no longer displays a branch dropdown. Its WhatsApp destination follows the project location automatically: Semporna uses the Semporna branch, and other locations use HQ Kota Kinabalu.
