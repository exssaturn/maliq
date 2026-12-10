import './configure-runtime.mjs';
import './check-locales.mjs';
import fs from 'node:fs';
fs.rmSync('dist',{recursive:true,force:true}); fs.mkdirSync('dist',{recursive:true});
fs.cpSync('public','dist',{recursive:true}); fs.cpSync('src','dist',{recursive:true});
// Use the configured sharing destination for social preview metadata on any host.
const campaign=JSON.parse(fs.readFileSync('src/data/campaign.json','utf8'));
const og=new URL('assets/og.png',campaign.measurement.sharing.baseUrl).href.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
fs.writeFileSync('dist/index.html',fs.readFileSync('dist/index.html','utf8').replace(/(<meta property="og:image" content=")[^"]*(")/,(_,before,after)=>before+og+after));
const files=[]; function walk(p){for(const f of fs.readdirSync(p,{withFileTypes:true})){const q=p+'/'+f.name;f.isDirectory()?walk(q):files.push({path:q,bytes:fs.statSync(q).size});}} walk('dist');
fs.mkdirSync('evidence',{recursive:true});
fs.writeFileSync('evidence/build-assets.json',JSON.stringify(files,null,2));
console.log(`Built ${files.length} static files; no dependencies.`);
