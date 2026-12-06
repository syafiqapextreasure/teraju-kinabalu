import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = path.resolve(root, '..', 'outputs');
const outDir = path.join(root, 'public', 'assets');
// Rectangles are native source pixels: left, top, width, height. No resize or retouching.
const crops = [
 ['kitchen','V4-08-Inspirasi.png',35,740,470,160],
 ['bedroom','V4-08-Inspirasi.png',535,740,455,160],
 ['bathroom','V4-06-Renovasi-Hotel.png',356,904,310,180],
 ['dining','V4-03-Interior-Design.png',558,840,430,130],
 ['wardrobe','V4-03-Interior-Design.png',558,1025,430,135],
 ['office','V4-08-Inspirasi.png',35,1044,467,140],
 ['single-storey','V5-02-Design-Build-Kalkulator.png',37,465,300,110],
 ['commercial','V4-11-Liputan-Sabah.png',363,966,295,155],
 ['paver','V5-05-Kejuruteraan-Awam-Kalkulator.png',30,555,220,95],
 ['concrete','V5-05-Kejuruteraan-Awam-Kalkulator.png',280,515,217,135],
 ['premix','V5-05-Kejuruteraan-Awam-Kalkulator.png',530,515,217,135],
 ['crusher','V5-05-Kejuruteraan-Awam-Kalkulator.png',780,515,217,135],
 ['epoxy-basic','V5-14-Lantai-SPC-Epoxy-Kalkulator.png',22,1386,198,104],
 ['epoxy-antislip','V5-14-Lantai-SPC-Epoxy-Kalkulator.png',240,1386,194,104],
 ['epoxy-uv','V5-14-Lantai-SPC-Epoxy-Kalkulator.png',455,1386,194,104],
 ['epoxy-flake','V5-14-Lantai-SPC-Epoxy-Kalkulator.png',670,1386,194,104],
 ['spc-light','V5-14-Lantai-SPC-Epoxy-Kalkulator.png',420,625,95,65],
 ['spc-natural','V5-14-Lantai-SPC-Epoxy-Kalkulator.png',536,625,65,65],
 ['spc-grey','V5-14-Lantai-SPC-Epoxy-Kalkulator.png',651,625,95,65],
 ['spc-dark','V5-14-Lantai-SPC-Epoxy-Kalkulator.png',766,625,95,65],
 ['pvc-standard','V5-15-Partition-Siling-Kalkulator.png',30,515,135,125],
 ['pvc-wood','V5-15-Partition-Siling-Kalkulator.png',220,515,158,125],
 ['pvc-premium','V5-15-Partition-Siling-Kalkulator.png',400,515,157,125],
 ['pvc-fluted','V5-15-Partition-Siling-Kalkulator.png',580,515,158,125],
 ['pvc-soffit','V5-15-Partition-Siling-Kalkulator.png',763,515,160,125],
 ['pump','V4-07-Servis-Sokongan.png',282,716,220,135],
 ['tinted','V4-07-Servis-Sokongan.png',766,716,220,135],
 ['unfinished','V4-04-Full-Renovation.png',335,305,225,130],
];
await mkdir(outDir,{recursive:true});
const assets=[];
for (const [name,source,left,top,width,height] of crops) {
 const input=path.join(sourceDir,source); const meta=await sharp(input).metadata();
 if (left+width>meta.width || top+height>meta.height) throw Error(`Invalid crop: ${name}`);
 await sharp(input).extract({left,top,width,height}).webp({lossless:true}).toFile(path.join(outDir,`${name}.webp`));
 assets.push({name,output:`public/assets/${name}.webp`,source:`../outputs/${source}`,originalDimensions:{width:meta.width,height:meta.height},crop:{left,top,width,height},processing:'Exact pixel crop; lossless WebP; no resizing or retouching.',provenance:'Approved website reference artwork; illustrative concept imagery.'});
}
await mkdir(path.join(root,'docs'),{recursive:true});
await writeFile(path.join(root,'docs','reference-assets.json'),JSON.stringify({assets},null,2)+'\n');
console.log(`Extracted ${assets.length} assets.`);
