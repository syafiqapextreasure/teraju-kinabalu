import sharp from 'sharp';
import {copyFile,stat,writeFile} from 'node:fs/promises';
const names=['floor-spc-natural','floor-spc-light','floor-spc-grey','floor-spc-dark','floor-epoxy-basic','floor-epoxy-antislip','floor-epoxy-uv','floor-epoxy-flake','hero-aircond-v2','hero-plumbing','hero-cabinets','hero-tinted','concrete-sharp','premix-sharp','crusher-sharp','hero-ceiling-v2','hero-floor-overview','hotel-suite','plumbing-tank'];
await copyFile('assets/raw/hero-floor.png','assets/raw/floor-spc-natural.png');
const report=[];
for(const name of names){
 const source=`assets/raw/${name}.png`,out=`public/assets/${name}.webp`;
 await sharp(source).webp({lossless:true,effort:6}).toFile(out);
 const meta=await sharp(out).metadata();
 report.push({name,width:meta.width,height:meta.height,pngBytes:(await stat(source)).size,webpBytes:(await stat(out)).size,compression:'lossless'});
 if(name.startsWith('hero-'))for(const width of [640,1024]) await sharp(source).resize({width,withoutEnlargement:true}).webp({lossless:true,effort:6}).toFile(`public/assets/${name}-${width}.webp`);
 if(name.startsWith('floor-spc-')){
  // Sample only the visible lower-right floor surface; this is an extraction, not a creative edit.
  const {width,height}=meta,size=Math.round(width*.18);
  await sharp(source).extract({left:Math.round(width*.71),top:height-size-30,width:size,height:size}).resize(320,320).webp({lossless:true}).toFile(`public/assets/spc-${name.replace('floor-spc-','')}.webp`);
 }
}
await writeFile('docs/revision-assets.json',JSON.stringify(report,null,2)+'\n');
console.log(`Prepared ${report.length} sharp photographs, four floor swatches, and responsive hero variants with lossless WebP.`);
