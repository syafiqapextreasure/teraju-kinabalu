import sharp from 'sharp';
import { readFile, copyFile, mkdir, stat, writeFile } from 'node:fs/promises';
const {assets} = JSON.parse(await readFile('docs/commercial-image-prompts.json','utf8'));
await mkdir('assets/raw',{recursive:true});
const report=[];
for(const asset of assets){
 const source=`assets/raw/${asset.name}.png`;
 await copyFile(asset.source,source);
 for(const width of [1536,1024,640]){
  const output=`public/assets/${asset.name}${width===1536?'':'-'+width}.webp`;
  await sharp(source).resize({width,withoutEnlargement:true}).webp({lossless:true,effort:6}).toFile(output);
  const meta=await sharp(output).metadata();
  report.push({name:asset.name,output,width:meta.width,height:meta.height,bytes:(await stat(output)).size,compression:'lossless WebP'});
 }
}
await writeFile('docs/commercial-assets.json',JSON.stringify(report,null,2)+'\n');
console.log(`Prepared ${assets.length} assets in three responsive sizes.`);
