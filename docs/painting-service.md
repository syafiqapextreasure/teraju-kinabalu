# Painting service and uniform update

Page: `/servis/mengecat`, included in the service navigation, home/service cards, enquiry service list, sitemap and Service metadata. Current site: 23 pages and 15 services.

| Brand | Interior per kps | Exterior per kps |
| --- | --- | --- |
| Dulux / ICI | RM4.00 | RM5.20 |
| Nippon Paint | RM3.50 | RM4.70 |

Rates are supplied by the owner. The calculator measures **paintable surface**, not floor area. Square metres convert using 1 kps = 0.09290304 m². Major repairs, skim coat and special scaffolding are assessed separately. Product series, colours, coat count and preparation scope are confirmed in the quotation. No unsupported product-performance or approved-dealer claim is made.

The food court calculator now routes enquiries by project location automatically, matching the restaurant calculator, with no branch dropdown.

## Image assets

Built-in ImageGen produced two painting photographs and edited five photographs to apply the current gold roof/four-window mark with **Teraju Kinabalu (M) Sdn. Bhd.** on worker uniforms. The air-conditioning worker was already correctly branded. Superseded unbranded public images were removed, with originals preserved locally under ignored `assets/raw`.

Final asset names: `hero-painting-v2`, `painting-interior-v2`, `hero-plumbing-v2`, `hero-civil-v2`, `premix-sharp-v2`. Each is in `public/assets` as lossless WebP at 1536, 1024 and 640 px. See [prompts, source paths and final output paths](painting-worker-assets.json). Recreate them with `node scripts/prepare-worker-assets.mjs` when the source PNGs are available locally.

The painting unit and browser tests cover all four rates, metric conversion, invalid area, rate-card selection and WhatsApp/form handoff. The responsive browser test checks 360, 768, 1440 and 2560 px.
