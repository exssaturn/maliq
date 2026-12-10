import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {campaignLink} from '../scripts/campaign-link.mjs';
import {captureAttribution} from '../src/attribution.mjs';
const config=JSON.parse(fs.readFileSync('src/data/campaign.json','utf8'));
test('handover campaign links round-trip through the actual attribution filter',()=>{
 const c=structuredClone(config);c.measurement.sharing.baseUrl='https://quiz.example.org/?old=discard#fragment';c.measurement.attribution.allowed.utm_content.push('partner_01');
 const values={utm_source:'influencer',utm_medium:'social',utm_campaign:'smr_kl_2027',utm_content:'partner_01'};
 const link=campaignLink(c,values),url=new URL(link),a=captureAttribution(link,'',c.measurement.attribution);
 assert.equal(url.origin,'https://quiz.example.org');assert.equal(url.hash,'');assert.equal(url.searchParams.has('old'),false);
 for(const [key,value] of Object.entries(values))assert.equal(a[key],value);
});
test('campaign helper refuses missing, unknown or unapproved values instead of silently losing attribution',()=>{
 const valid={utm_source:'instagram',utm_medium:'social',utm_campaign:'smr_kl_2027'};
 for(const values of [{},{...valid,utm_content:'unapproved'},{...valid,email:'person@example.org'},{...valid,utm_source:'https://example.org'}])assert.throws(()=>campaignLink(config,values));
 const c=structuredClone(config);c.measurement.sharing.baseUrl='http://example.org/';assert.throws(()=>campaignLink(c,valid));
});
