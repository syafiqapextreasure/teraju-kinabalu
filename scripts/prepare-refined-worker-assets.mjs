import {readFile,writeFile,copyFile} from 'node:fs/promises';
import sharp from 'sharp';
const {assets}=JSON.parse(await readFile('docs/worker-logo-refinement.json','utf8'));
for(const {name,source,previous} of assets){
 await copyFile(source,`assets/raw/${name}.png`);
 for(const width of [1536,1024,640])await sharp(source).resize({width}).webp({lossless:true,effort:6}).toFile(`public/assets/${name}${width===1536?'':'-'+width}.webp`);
 for(const file of ['src/data.mjs','src/pages.mjs','scripts/build.mjs']){
  const content=await readFile(file,'utf8');
  await writeFile(file,content.replaceAll(`'${previous}'`,`'${name}'`));
 }
}
