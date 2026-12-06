import sharp from 'sharp';
import { readFile,writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'), out=path.join(root,'public','assets');
const assets=[];
const sheet=path.join(root,'assets','raw','closing-enhanced.png');const sm=await sharp(sheet).metadata();
if(sm.width!==1536||sm.height!==1024) throw Error('Unexpected closing sheet dimensions');
const photos=['office-kk-concept','office-semporna-concept','closing-plan','closing-aircond'];
for(let i=0;i<photos.length;i++){
 const crop={left:(i%2)*768,top:Math.floor(i/2)*512,width:768,height:512};
 await sharp(sheet).extract(crop).webp({lossless:true}).toFile(path.join(out,`${photos[i]}.webp`));
 assets.push({name:photos[i],source:'assets/raw/closing-enhanced.png',originalDimensions:{width:sm.width,height:sm.height},crop,output:`public/assets/${photos[i]}.webp`,processing:'Native quadrant, lossless WebP, no resizing.',provenance:'Generated concept illustration; not evidence of an actual office or completed project.'});
}
const atlas=path.join(root,'assets','raw','detail-icons.png');const am=await sharp(atlas).metadata();
if(am.width!==1263||am.height!==1246||!am.hasAlpha) throw Error('Unexpected detail atlas dimensions');
const icons=['doc','target','mail','calendar','aircond-clean','aircond-install','faq','info','crane'];
for(let i=0;i<icons.length;i++){
 const row=Math.floor(i/3),top=Math.floor(row*am.height/3), bottom=Math.floor((row+1)*am.height/3);
 const crop={left:(i%3)*421,top,width:421,height:bottom-top};
 const cell=await sharp(atlas).extract(crop).png().toBuffer();
 await sharp(cell).trim({background:'#00000000',threshold:20}).resize(128,128,{fit:'contain',background:'#00000000'}).webp({lossless:true}).toFile(path.join(out,`icon-${icons[i]}.webp`));
 assets.push({name:`icon-${icons[i]}`,source:'assets/raw/detail-icons.png',originalDimensions:{width:am.width,height:am.height},crop,output:`public/assets/icon-${icons[i]}.webp`,processing:'Transparent cell, trimmed and resized to 128 × 128, lossless WebP.'});
}
await writeFile(path.join(root,'docs','final-assets.json'),JSON.stringify({assets},null,2)+'\n');
const prior=path.join(root,'docs','supplementary-assets.json');const data=JSON.parse(await readFile(prior,'utf8'));
for(const a of data.assets) if(['office-kk-concept','office-semporna-concept'].includes(a.name)) a.supersededBy='docs/final-assets.json';
await writeFile(prior,JSON.stringify(data,null,2)+'\n');
console.log(`Prepared ${assets.length} final assets.`);
