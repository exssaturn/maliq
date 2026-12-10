import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {approvedValue,UTM_KEYS} from '../src/attribution.mjs';
export function campaignLink(config,values){
 const url=new URL(config.measurement.sharing.baseUrl);
 if(url.protocol!=='https:'||url.username||url.password)throw Error('A credential-free HTTPS sharing base URL is required.');
 url.search='';url.hash='';
 for(const key of ['utm_source','utm_medium','utm_campaign'])if(!values[key])throw Error('Missing '+key);
 for(const [key,value] of Object.entries(values)){
  if(!UTM_KEYS.includes(key)||!approvedValue(config.measurement.attribution,key,value))throw Error('Unapproved marketing parameter: '+key+'='+value);
  url.searchParams.set(key,value);
 }
 return url.href;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{
  const values={};for(const arg of process.argv.slice(2)){const i=arg.indexOf('=');if(i<1)throw Error('Use utm_source=instagram utm_medium=social utm_campaign=smr_kl_2027');const key=arg.slice(0,i);if(key in values)throw Error('Duplicate '+key);values[key]=arg.slice(i+1);}
  console.log(campaignLink(JSON.parse(fs.readFileSync('src/data/campaign.json','utf8')),values));
 }catch(error){console.error(error.message);process.exitCode=1;}
}
