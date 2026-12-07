import {readFile,writeFile,copyFile,readdir,unlink} from 'node:fs/promises';
import {resolve} from 'node:path';
import sharp from 'sharp';
const {assets}=JSON.parse(await readFile('docs/painting-worker-assets.json','utf8'));
for(const {name,source} of assets){
 await copyFile(source,`assets/raw/${name}.png`);
 for(const width of [1536,1024,640])await sharp(source).resize({width}).webp({lossless:true,effort:6}).toFile(`public/assets/${name}${width===1536?'':'-'+width}.webp`);
}
const replacements=[['hero-painting','hero-painting-v2'],['painting-interior','painting-interior-v2'],['hero-plumbing','hero-plumbing-v2'],['hero-civil','hero-civil-v2'],['premix-sharp','premix-sharp-v2']];
for(const file of ['src/data.mjs','src/pages.mjs','src/painting-page.mjs','scripts/build.mjs']){
 let text=await readFile(file,'utf8');
 for(const [oldName,newName] of replacements)text=text.replaceAll(`'${oldName}'`,`'${newName}'`);
 await writeFile(file,text);
}
// Keep originals locally; remove superseded unbranded versions from public output.
const oldNames=[...replacements.map(([name])=>name),'hero-aircond','premix'];
const assetRoot=resolve('public/assets');
for(const file of await readdir(assetRoot)){
 if(!oldNames.some(name=>[`${name}.webp`,`${name}-640.webp`,`${name}-1024.webp`].includes(file)))continue;
 const path=resolve(assetRoot,file);if(!path.startsWith(assetRoot+'/')&&!path.startsWith(assetRoot+'\\'))throw Error('Outside asset directory');
 await copyFile(path,`assets/raw/previous-${file}`);await unlink(path);
}
