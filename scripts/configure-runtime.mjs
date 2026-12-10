import fs from 'node:fs';
import {validateConfig} from '../src/operations.mjs';
const config=JSON.parse(fs.readFileSync('src/data/campaign.json','utf8'));
validateConfig(config);
fs.writeFileSync('src/runtime-config.mjs','// Generated from src/data/campaign.json. Edit the JSON and rebuild. Never place secrets here.\nexport const config='+JSON.stringify(config)+';\n');
console.log('Operational settings validated; runtime configuration generated.');
