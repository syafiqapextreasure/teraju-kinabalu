import sharp from 'sharp';
import {readFile,mkdir,copyFile} from 'node:fs/promises';
import {join} from 'node:path';
const manifest=JSON.parse(await readFile('docs/material-assets.json','utf8'));
const source=process.argv[2];
if(!source)throw new Error('Pass the directory containing generated source PNGs.');
await mkdir('assets/raw',{recursive:true});
await mkdir('docs/logo-options',{recursive:true});
for(const item of manifest.photos){
 const input=join(source,item.source);
 await copyFile(input,`assets/raw/${item.name}.png`);
 for(const width of [1536,1024,640]){
  await sharp(input).resize({width,withoutEnlargement:true}).webp({lossless:true,effort:6}).toFile(`public/assets/${item.name}${width===1536?'':`-${width}`}.webp`);
 }
}
for(const item of manifest.logos){
 const input=join(source,item.source);
 await copyFile(input,`docs/logo-options/${item.name}.png`);
 await sharp(input).flatten({background:'#041e42'}).resize({width:1400,withoutEnlargement:true}).png().toFile(`docs/logo-options/${item.name}-preview.png`);
}
console.log('Prepared four responsive material photographs and three logo samples.');
await sharp('docs/logo-options/puncak-kinabalu.png').trim().webp({lossless:true,effort:6}).toFile('public/assets/brand-puncak-kinabalu.webp');
await copyFile(join(source,manifest.emblem.source),'assets/raw/brand-puncak-emblem.png');
await sharp(join(source,manifest.emblem.source)).trim().resize({width:512}).webp({lossless:true,effort:6}).toFile('public/assets/brand-puncak-emblem.webp');
