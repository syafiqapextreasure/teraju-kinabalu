import sharp from 'sharp';
import { mkdir, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const groups={
 'gallery-enhanced.png':['kitchen','bedroom','bathroom','wardrobe'],
 'property-enhanced.png':['single-storey','commercial','office','paver'],
 'epoxy-enhanced.png':['epoxy-basic','epoxy-antislip','epoxy-uv','epoxy-flake'],
 'ceiling-enhanced.png':['pvc-standard','pvc-wood','pvc-premium','pvc-fluted'],
 'utility-enhanced.png':['pvc-soffit','pump','tinted','unfinished'],
 'rooms-enhanced.png':['construction-frame','plaster-room','hotel-lobby','hotel-corridor'],
};
const assets=[]; await mkdir(path.join(root,'public','assets'),{recursive:true});
for(const [source,names] of Object.entries(groups)){
 const input=path.join(root,'assets','raw',source), metadata=await sharp(input).metadata();
 if(metadata.width!==1536 || metadata.height!==1024) throw Error(`Unexpected dimensions: ${source}`);
 for(let i=0;i<4;i++){
  const crop={left:(i%2)*768,top:Math.floor(i/2)*512,width:768,height:512};
  const dest=path.join(root,'public','assets',`${names[i]}.webp`);
  await sharp(input).extract(crop).webp({lossless:true}).toFile(dest);
  assets.push({name:names[i],source:`assets/raw/${source}`,originalDimensions:{width:1536,height:1024},crop,output:`public/assets/${names[i]}.webp`,bytes:(await stat(dest)).size,provenance:'Generated illustrative concept sheet; extracted quadrant; not a photograph of a completed project.',processing:'Native 768 × 512 pixel quadrant, lossless WebP, no resizing or retouching.'});
 }
}
await writeFile(path.join(root,'docs','enhanced-assets.json'),JSON.stringify({assets},null,2)+'\n');
console.log(`Extracted ${assets.length} enhanced images.`);
