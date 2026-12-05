import {mkdir,readFile,writeFile,copyFile} from 'node:fs/promises';
const files=['index.html','app.js','config.js','engine.js','offline-ledger.js','features.js','style.css','sw.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','wallet-art.svg'];
const release=Date.now().toString();
// Validate all source files before touching the hosting directory.
for(const f of files)await readFile(f);
await mkdir('public',{recursive:true});
for(const f of files){if(['index.html','app.js','features.js','sw.js'].includes(f)){let src=await readFile(f,'utf8');src=src.replace(/\?v=23\b/g,'?v='+release).replace(/finora-v23\b/g,'finora-v'+release);await writeFile('public/'+f,src)}else await copyFile(f,'public/'+f)}
console.log('Prepared FINORA release '+release+'. Deploy with firebase deploy --only hosting --project YOUR_PROJECT_ID');
