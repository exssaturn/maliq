export const LANGUAGES=Object.freeze(['en','bm']);
export const languageOrDefault=value=>LANGUAGES.includes(value)?value:'en';
export function localizedQuestion(spec,locale,index){const q=spec.questions[index];return {...q,text:locale.questions[q.id],options:q.options.map(o=>({...o,text:locale.questions[o.id]}))};}
export const cardKey=(language,code)=>`${language}:${code}`;
export const cardPath=(visual,language)=>visual.shareOutputs?.[language]||visual.shareOutput;
export function validateLocale(spec,locale,keys){for(const k of keys)if(typeof locale.ui[k]!=='string'||!locale.ui[k])throw Error('Missing interface text: '+k);for(const q of spec.questions){if(!locale.questions[q.id])throw Error(q.id);for(const o of q.options)if(!locale.questions[o.id])throw Error(o.id);}for(const a of spec.archetypes){const t=locale.archetypes[a.code];for(const k of ['name','song','quote','description','superpower','confession','songConnection','secondary','invitation','share'])if(!t?.[k])throw Error(a.code+'.'+k);if(t.song!==a.song)throw Error('Changed song: '+a.code);}return true;}
