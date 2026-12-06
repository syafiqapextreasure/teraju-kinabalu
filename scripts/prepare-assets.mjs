import sharp from 'sharp';
import { readdir, mkdir, writeFile, copyFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const raw=path.join(root,'assets','raw');
const output=path.join(root,'public','assets');
const icons=path.join(output,'icons');
const fonts=path.join(output,'fonts');
await Promise.all([mkdir(output,{recursive:true}),mkdir(icons,{recursive:true}),mkdir(fonts,{recursive:true})]);
const report={source:'assets/raw',processing:'Lossless WebP, responsive hero variants downsampled from original; atlas cells extracted and alpha retained.',images:[],icons:[],fonts:[]};
async function save(name,pipeline,source,kind){
 const target=path.join(output,name); await pipeline.webp({lossless:true}).toFile(target);
 const m=await sharp(target).metadata();const f=await stat(target);
 report.images.push({source,output:`public/assets/${name}`,kind,width:m.width,height:m.height,alpha:m.hasAlpha,bytes:f.size});
}
for(const file of (await readdir(raw)).filter(x=>x.endsWith('.png') && x!=='icon-atlas.png' && x!=='icon-extras.png' && x!=='detail-icons.png' && !x.endsWith('-enhanced.png'))){
 const src=path.join(raw,file), stem=path.basename(file,'.png'); const meta=await sharp(src).metadata();
 if(stem==='brand-mark') await save(`${stem}.webp`,sharp(src).trim({background:'#00000000',threshold:20}),file,'trimmed brand');
 else await save(`${stem}.webp`,sharp(src),file,'original dimensions');
 if(stem.startsWith('hero-')) for(const w of [640,1024]) {
  if(meta.width>=w) await save(`${stem}-${w}.webp`,sharp(src).resize({width:w,withoutEnlargement:true}),file,'responsive');
 }
}
const names=['home','sofa','tools','hardhat','location','calculator','cabinet','floor','ceiling','faucet','aircond','tinted','pump','shower','bed','office','roller','blueprint','shield','clock','ruler','layers','key','dialogue','sun','leaf','excavator','parking','phone','map'];
const atlas=path.join(raw,'icon-atlas.png');const m=await sharp(atlas).metadata();
if(m.width!==1374||m.height!==1145) throw Error('Unexpected atlas dimensions');
for(let i=0;i<names.length;i++){
 const left=(i%6)*229,top=Math.floor(i/6)*229;
 const dest=path.join(output,`icon-${names[i]}.webp`);
 const cell=await sharp(atlas).extract({left,top,width:229,height:229}).png().toBuffer();
 await sharp(cell).trim({background:'#00000000',threshold:20}).resize(128,128,{fit:'contain',background:'#00000000'}).webp({lossless:true}).toFile(dest);
 const meta=await sharp(dest).metadata(); report.icons.push({name:names[i],source:'icon-atlas.png',cell:{left,top,width:229,height:229},output:`public/assets/icon-${names[i]}.webp`,width:meta.width,height:meta.height,alpha:meta.hasAlpha});
}
for(const [family,weight,style] of [['libre-baskerville',400,'normal'],['libre-baskerville',700,'normal'],['libre-baskerville',400,'italic'],['inter',400,'normal'],['inter',500,'normal'],['inter',600,'normal'],['inter',700,'normal']]){
 const srcName=`${family}-latin-${weight}-${style}.woff2`; const destName=`${family}-${weight}${style==='italic'?'-italic':''}.woff2`;
 await copyFile(path.join(root,'node_modules','@fontsource',family,'files',srcName),path.join(fonts,destName));
 report.fonts.push({family,weight,style,source:`@fontsource/${family}/files/${srcName}`,output:`public/assets/fonts/${destName}`});
}
await mkdir(path.join(root,'docs'),{recursive:true});
await writeFile(path.join(root,'docs','assets-report.json'),JSON.stringify(report,null,2)+'\n');
console.log(`Prepared ${report.images.length} image variants, ${report.icons.length} icons, ${report.fonts.length} fonts.`);
