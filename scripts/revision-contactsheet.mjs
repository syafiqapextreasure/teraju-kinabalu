import sharp from 'sharp';
import {mkdir} from 'node:fs/promises';
await mkdir('qa/revision',{recursive:true});
const names=['floor-spc-natural','floor-spc-light','floor-spc-grey','floor-spc-dark','floor-epoxy-basic','floor-epoxy-antislip','floor-epoxy-uv','floor-epoxy-flake','hero-aircond-v2','concrete-sharp','premix-sharp','crusher-sharp','hero-plumbing','hero-cabinets','hero-tinted','hero-ceiling-v2'];
const layers=[];
for(let i=0;i<names.length;i++)layers.push({input:await sharp(`assets/raw/${names[i]}.png`).resize(384,256,{fit:'cover'}).png().toBuffer(),left:i%4*384,top:Math.floor(i/4)*256});
await sharp({create:{width:1536,height:1024,channels:3,background:'#ffffff'}}).composite(layers).jpeg({quality:94}).toFile('qa/revision/assets-sheet.jpg');
