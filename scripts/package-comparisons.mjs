import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const source=path.join(root,'qa','round-3');
const out=path.join(root,'docs','comparisons');
await fs.mkdir(out,{recursive:true});
const files=(await fs.readdir(source)).filter(f=>/^\d\d-comparison\.png$/.test(f));
const entries=[];
for(const file of files){
 const name=file.replace('.png','.webp');
 await sharp(path.join(source,file)).webp({lossless:true}).toFile(path.join(out,name));
 entries.push({id:file.slice(0,2),file:name});
}
await fs.writeFile(path.join(out,'README.md'),'# Approved design and browser comparison\n\nEach image places the approved artwork on the left and its implemented browser page on the right, at the same viewport width. The complete local comparison sets and responsive screenshots remain in the project workspace; these lossless WebP exports preserve the third-round desktop evidence. Later targeted corrections are recorded in the review reports.\n\n'+entries.map(e=>`- [Page ${e.id} comparison](${e.file})`).join('\n')+'\n');
console.log(`Packaged ${entries.length} lossless side-by-side comparisons.`);
