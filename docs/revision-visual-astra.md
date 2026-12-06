# Visual review of the revised service pages

Reviewed the 20-page local build in Chromium. The responsive geometry check covered every route at 360, 390, 651, 768, 875, 887, 948, 1024, 1440, 1920 and 2560 CSS pixels. At those widths, the document stayed within the viewport and each hero title and description stayed clear of its adjacent image. The separate visual review produced 28 screenshots of the revised components and service pages.

| Area | Observation |
| --- | --- |
| Services navigation | The desktop dropdown exposes the service index and all twelve services. The expanded phone menu scrolls in a single column. |
| Services gallery | The masonry changes from three desktop columns to two tablet columns and one phone column. The card back shows the service description and link. On keyboard activation with reduced motion, the back becomes readable without rotation. The inactive face is inert. |
| Flooring | Selecting SPC or epoxy shows that product's image, samples and details. Both previews occupy the same 398 px height at 1024 px. Two columns of epoxy samples keep all four rate ranges readable at intermediate widths. The phone layout stacks the preview and details. |
| Coverage | The Sabah outline, Kota Kinabalu and Semporna labels, routes and attribution fit on the phone and wide layouts. The route dash offset changed during observation. Reduced motion displayed static routes. |
| Branch maps | Both Google Maps frames rendered map tiles on the desktop contact page. The phone capture showed the map alongside the supplied branch information and a separate directions link. These are address-based embeds. The review confirms visible maps, not surveyed office coordinates. |
| Service photography | The ceiling, partition, plumbing, cabinetry and tinting pages show their respective trade subjects in desktop and phone hero crops. The partition page was also inspected at tablet width. |
| Loading | Delaying the tinting hero image response by 1.7 seconds exposed the placeholder. The actual photograph appeared after the response, in the same reserved area. |

The review led to CSS fixes for the expanded phone menu, clipped epoxy prices, mismatched flooring preview heights, and contact-page overflow at 360 and 651 px. It also improved the visibility of the town points and map routes. The screenshot run recorded zero page errors or failed requests. This review used the local build at port 4173.

### Final map label check

After the main review, the phone contact map moved to a full-width row between the heading and button. The home and coverage-page maps use their natural proportions on phones. The final check covered both labels on all three pages at 360, 390 and 768 px. Each label stayed inside its background and map, and every page stayed inside the viewport. The measurements below give the rendered font size in CSS pixels.

| Page | 360 px | 390 px | 768 px |
| --- | ---: | ---: | ---: |
| Home | 17.9 | 19.4 | 21.4 |
| Contact | 16.1 | 17.6 | 19.1 |
| Coverage | 17.2 | 18.7 | 17.0 |

The three [home](../qa/revision/astra/21-map-label-home-390.png), [contact](../qa/revision/astra/21-map-label-hubungi-390.png) and [coverage](../qa/revision/astra/21-map-label-liputan-sabah-390.png) captures show the final phone maps. The [map measurements](../qa/revision/astra/map-label-check.json) record all nine cases.

## Evidence

The full-size images and six overview sheets are in [the screenshot folder](../qa/revision/astra/). The [browser observations](../qa/revision/astra/inspection.json) include the active card face, visible rate strings, animation state, iframe origins and image loading states.

- [Desktop menu](../qa/revision/astra/01-menu-desktop.png), [phone menu](../qa/revision/astra/05-menu-mobile.png), [desktop masonry](../qa/revision/astra/02-masonry-desktop.png) and [tablet masonry](../qa/revision/astra/04-masonry-tablet.png)
- [Desktop card back](../qa/revision/astra/03-card-back-desktop.png) and [reduced-motion keyboard result](../qa/revision/astra/18-keyboard-reduced-motion-card.png)
- [SPC](../qa/revision/astra/07-floor-spc.png), [epoxy](../qa/revision/astra/08-floor-epoxy.png) and [phone epoxy samples](../qa/revision/astra/09-epoxy-phone.png)
- [2560 px homepage](../qa/revision/astra/10-home-2560.png), [phone coverage](../qa/revision/astra/12-map-phone.png) and [both live branch maps](../qa/revision/astra/17-both-maps-desktop.png)
- [Loading placeholder](../qa/revision/astra/19-hero-loading-phone.png) and [loaded tinting photograph](../qa/revision/astra/20-hero-loaded-phone.png)
