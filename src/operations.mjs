import {ticketDestination} from './state.mjs';
// Operational clock values must include Kuala Lumpur's explicit UTC+08:00 offset.
export function klTimestamp(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+08:00$/.test(value))return NaN;
 const n=Date.parse(value);return Number.isFinite(n)&&new Date(n+8*3600000).toISOString().slice(0,19)===value.slice(0,19)?n:NaN;
}
export function eventPhase(config,now=Date.now()){
 if(config.postConcert.mode==='post')return 'post';
 if(config.postConcert.mode==='pre')return 'pre';
 return config.ticketing.status==='ended'||now>=klTimestamp(config.event.endsAt)?'post':'pre';
}
export function eventDate(config){
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:config.event.timezone,day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true}).formatToParts(new Date(config.event.dateTime));
 const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));return `${p.day} ${p.month} ${p.year} · ${Number(p.hour)}:${p.minute} ${p.dayPeriod.toUpperCase()}`;
}
export function primaryAction(config,now=Date.now()){
 if(eventPhase(config,now)==='post')return config.postConcert.action==='share'&&config.features.sharing?'share':'retake';
 if(config.features.ticketing&&['on_sale','link_available'].includes(config.ticketing.status)&&ticketDestination(config.ticketing))return 'ticket';
 return config.features.sharing?'share':'retake';
}
export function advertisedPrices(config,language,now=Date.now()){
 if(eventPhase(config,now)==='post'||!config.features.ticketing||!config.ticketing.showPrices)return [];
 const formatter=new Intl.NumberFormat(language==='bm'?'ms-MY':'en-MY',{style:'currency',currency:config.ticketing.currency});
 return config.ticketing.advertisedPrices.map(p=>({id:p.id,label:p.label[language],amount:formatter.format(p.amount)}));
}
export function validateConfig(c){
 const check=(ok,message)=>{if(!ok)throw Error('Operational configuration: '+message);};
 check(c.schemaVersion===1,'unsupported schema');check(c.event?.timezone==='Asia/Kuala_Lumpur','timezone must be Asia/Kuala_Lumpur');
 const start=klTimestamp(c.event.dateTime),end=klTimestamp(c.event.endsAt);check(Number.isFinite(start)&&Number.isFinite(end)&&end>start,'valid start/end with +08:00 required');
 check(['auto','pre','post'].includes(c.postConcert?.mode),'postConcert.mode must be auto, pre or post');check(['share','retake'].includes(c.postConcert.action),'post-concert action must reuse share or retake');
 check(typeof c.event.venue==='string'&&c.event.venue.trim()&&typeof c.event.name==='string'&&c.event.name.trim(),'event name and venue required');
 check(['link_available','on_sale','paused','sold_out','ended','pending'].includes(c.ticketing.status),'unknown ticket status');
 check(!c.ticketing.approvedUrl||ticketDestination(c.ticketing),'ticket URL must use HTTPS and an allowed host');
 check(typeof c.ticketing.showPrices==='boolean'&&Array.isArray(c.ticketing.advertisedPrices),'pricing configuration required');
 check(!c.ticketing.showPrices||c.ticketing.advertisedPrices.length>0,'approved bilingual prices required before displaying prices');
 for(const p of c.ticketing.advertisedPrices)check(/^[a-z0-9_-]+$/.test(p.id)&&Number.isFinite(p.amount)&&p.amount>=0&&['en','bm'].every(l=>typeof p.label?.[l]==='string'&&p.label[l].trim()),'price ID, amount and approved EN/BM labels required');
 check(/^[A-Z]{3}$/.test(c.ticketing.currency),'ISO currency required');
 for(const k of ['secondaryExtension','sharing','nativeSharing','ticketing'])check(typeof c.features?.[k]==='boolean','boolean feature '+k+' required');
 check(typeof c.audio?.enabled==='boolean'&&['on','off'].includes(c.audio.defaultPreference),'audio settings required');
 for(const k of ['dataTimeoutMs','audioManifestTimeoutMs','audioLoadTimeoutMs','cardTimeoutMs'])check(Number.isInteger(c.performance?.[k])&&c.performance[k]>=1000&&c.performance[k]<=60000,'timeout '+k+' must be 1–60 seconds');
 const m=c.measurement;check(m&&typeof m.ga4?.enabled==='boolean'&&typeof m.meta?.enabled==='boolean','measurement settings required');
 check(!m.ga4.enabled||/^G-[A-Z0-9]{4,20}$/.test(m.ga4.measurementId),'GA4 enabled without valid ID');check(!m.meta.enabled||/^\d{5,30}$/.test(m.meta.pixelId),'Meta enabled without valid ID');
 let u;try{u=new URL(m.sharing.baseUrl);}catch{}check(u?.protocol==='https:'&&!u.username&&!u.password,'sharing base URL must be credential-free HTTPS');
 check(Number.isInteger(m.transport?.loadTimeoutMs)&&m.transport.loadTimeoutMs>=1000&&m.transport.loadTimeoutMs<=30000,'provider timeout must be 1–30 seconds');
 check(Number.isInteger(m.transport.maxQueuedEvents)&&m.transport.maxQueuedEvents>=1&&m.transport.maxQueuedEvents<=100,'provider queue must be 1–100');
 return true;
}
// A client-side clock: no claim of authoritative server time. Recheck on foreground return.
export function watchEventPhase(config,onChange,{now=Date.now,setTimer=setTimeout,clearTimer=clearTimeout}={}){
 let phase=eventPhase(config,now()),timer=null,stopped=false;
 function check(){if(stopped)return;clearTimer(timer);const next=eventPhase(config,now());if(next!==phase){phase=next;onChange(next);}const until=klTimestamp(config.event.endsAt)-now();timer=setTimer(check,config.postConcert.mode==='auto'&&until>0?Math.min(60000,Math.max(1,until)):60000);}
 check();return {check,stop(){stopped=true;clearTimer(timer);}};
}
