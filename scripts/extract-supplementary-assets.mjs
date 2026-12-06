import sharp from 'sharp';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const output=path.join(root,'public','assets'); await mkdir(output,{recursive:true});
const assets=[];
const iconSource=path.join(root,'assets','raw','icon-extras.png');
const im=await sharp(iconSource).metadata(); if(im.width!==1536||im.height!==1024) throw Error('Unexpected icon atlas dimensions');
const icons=['skirting','foam','profile-ending','plastic-sheet','people','whatsapp'];
for(let i=0;i<icons.length;i++){
 const crop={left:(i%3)*512,top:Math.floor(i/3)*512,width:512,height:512};
 const cell=await sharp(iconSource).extract(crop).png().toBuffer();
 await sharp(cell).trim({background:'#00000000',threshold:20}).resize(128,128,{fit:'contain',background:'#00000000'}).webp({lossless:true}).toFile(path.join(output,`icon-${icons[i]}.webp`));
 assets.push({name:`icon-${icons[i]}`,source:'assets/raw/icon-extras.png',originalDimensions:{width:1536,height:1024},crop,output:`public/assets/icon-${icons[i]}.webp`,processing:'Transparent quadrant, trimmed and resized to 128 × 128, lossless WebP.'});
}
const crops=[
 ['office-kk-concept','V4-10-Tentang-Kami.png',35,1125,238,130],
 ['office-semporna-concept','V4-10-Tentang-Kami.png',525,1125,238,130],
 ['coverage-kk-concept','V4-11-Liputan-Sabah.png',34,488,240,175],
 ['coverage-semporna-concept','V4-11-Liputan-Sabah.png',528,488,255,175],
];
for(const [name,source,left,top,width,height] of crops){
 const input=path.join(root,'..','outputs',source); const m=await sharp(input).metadata(); const crop={left,top,width,height};
 await sharp(input).extract(crop).webp({lossless:true}).toFile(path.join(output,`${name}.webp`));
 assets.push({name,source:`../outputs/${source}`,originalDimensions:{width:m.width,height:m.height},crop,output:`public/assets/${name}.webp`,processing:'Native-pixel crop, lossless WebP, no resizing.',provenance:'Illustrative concept image from approved reference, not evidence of an actual office.'});
}
await writeFile(path.join(root,'docs','supplementary-assets.json'),JSON.stringify({assets},null,2)+'\n'); console.log(`Prepared ${assets.length} supplementary assets.`);
