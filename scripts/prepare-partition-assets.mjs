import sharp from 'sharp';
import {mkdir,stat,writeFile} from 'node:fs/promises';
const materials=['gypsum','moisture','acoustic','cement'];
const report=[];
for(const material of materials){
 const name=`partition-${material}`,source=`assets/raw/${name}.png`;
 for(const width of [1536,1024,640]){
  const output=`public/assets/${name}${width===1536?'':'-'+width}.webp`;
  await sharp(source).resize({width,withoutEnlargement:true}).webp({lossless:true,effort:6}).toFile(output);
  const meta=await sharp(output).metadata();
  report.push({source,output,width:meta.width,height:meta.height,bytes:(await stat(output)).size,compression:'lossless WebP'});
 }
}
await writeFile('docs/partition-assets.json',JSON.stringify(report,null,2)+'\n');
await mkdir('qa/partition-cards',{recursive:true});
const pieces=await Promise.all(materials.map(async(material,i)=>({input:await sharp(`public/assets/partition-${material}.webp`).resize(768,512).toBuffer(),left:(i%2)*768,top:Math.floor(i/2)*512})));
await sharp({create:{width:1536,height:1024,channels:3,background:'#fff'}}).composite(pieces).jpeg({quality:94}).toFile('qa/partition-cards/materials.jpg');
console.log('Prepared four distinct material photographs in three lossless responsive sizes.');
