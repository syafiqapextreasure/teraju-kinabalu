import sharp from 'sharp';
import {mkdir} from 'node:fs/promises';
await mkdir('docs/revision-previews',{recursive:true});
const files={
 'service-gallery':'02-masonry-desktop.png',
 'service-detail':'03-card-back-desktop.png',
 'floor-spc':'07-floor-spc.png',
 'floor-epoxy':'08-floor-epoxy.png',
 'coverage-map':'11-map-wide.png',
 'mobile-menu':'05-menu-mobile.png',
 'branch-maps':'17-both-maps-desktop.png',
 'coverage-phone':'21-map-label-home-390.png',
 'contact-map-phone':'21-map-label-hubungi-390.png'
};
for(const [name,file] of Object.entries(files))await sharp(`qa/revision/astra/${file}`).webp({lossless:true}).toFile(`docs/revision-previews/${name}.webp`);
console.log('Packaged nine reviewed UI captures.');
