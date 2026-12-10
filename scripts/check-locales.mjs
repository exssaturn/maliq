import fs from 'node:fs';import {validateLocale} from '../src/locale.mjs';
const spec=JSON.parse(fs.readFileSync('src/data/quiz.json')),app=fs.readFileSync('src/app.mjs','utf8');
const required=['loadErrorHeading','loadError','reload',...new Set([...app.matchAll(/\bt\(['"]([^'"]+)['"]\)/g)].map(m=>m[1]))],critical={};
for(const language of ['en','bm']){const l=JSON.parse(fs.readFileSync(`src/data/locales/${language}.json`));validateLocale(spec,l,required);critical[language]=Object.fromEntries(['loadingQuiz','skip','preview','soundOn','soundOff','loadErrorHeading','loadError','reload','bandLine','disclaimer','eyebrow','artist'].map(k=>[k,l.ui[k]]));}
fs.writeFileSync('src/critical-copy.mjs','// Generated from approved locale files.\nexport const criticalCopy='+JSON.stringify(critical)+';\n');console.log('All bilingual runtime messages validated.');
