import {CODES,eventAttribution} from './attribution.mjs';
export const KEYS={consent:'maliq-privacy-v1',visitor:'maliq-measurement-visitor',session:'maliq-measurement-session',journal:'maliq-measurement-journal'};
const DAY=86400000;
const read=(s,k)=>{try{return JSON.parse(s.getItem(k));}catch{return null;}};
const write=(s,k,v)=>{try{s.setItem(k,JSON.stringify(v));}catch{}};
const remove=(s,k)=>{try{s.removeItem(k);}catch{}};
export function availableProviders(config){return {analytics:config.ga4?.enabled===true&&/^G-[A-Z0-9]{4,20}$/.test(config.ga4.measurementId||''),advertising:config.meta?.enabled===true&&/^\d{5,30}$/.test(config.meta.pixelId||'')};}
export function loadConsent(store,config,now=Date.now()){
 const c=read(store,KEYS.consent);return c?.version===config.consentVersion&&Number.isFinite(c.expires)&&c.expires>now?{analytics:c.analytics===true,advertising:c.advertising===true,decided:true}:{analytics:false,advertising:false,decided:false};
}
export function saveConsent(store,config,choice,now=Date.now()){const c={version:config.consentVersion,analytics:choice.analytics===true,advertising:choice.advertising===true,expires:now+(config.consentDays||180)*DAY};write(store,KEYS.consent,c);return {...c,decided:true};}
export class Measurement {
 constructor({config,local,session,transport,attribution,now=Date.now,id=()=>crypto.randomUUID(),language=()=> 'en'}){Object.assign(this,{config,local,sessionStore:session,transport,incoming:attribution,now,id,language});this.available=availableProviders(config);this.active={analytics:false,advertising:false};this.journal={attempts:{},counter:0};this.audioSequence=0;this.lastAudio='';this.lastActions=new Map;this.memoryVisit=new Set;}
 setConsent(choice){
  const next={analytics:choice.analytics&&this.available.analytics,advertising:choice.advertising&&this.available.advertising};
  for(const kind of ['analytics','advertising'])if(!next[kind]){try{this.transport.stop(kind);}catch{}}
  const wasActive=this.enabled;this.active=next;
  if(!this.enabled){for(const key of [KEYS.visitor,KEYS.session])remove(this.local,key);remove(this.sessionStore,KEYS.journal);this.journal={attempts:{},counter:0};this.session=null;this.visitor=null;this.memoryVisit.clear();return;}
  this.ensureSession();const saved=read(this.sessionStore,KEYS.journal);if(!wasActive&&saved?.attempts&&typeof saved.counter==='number')this.journal=saved;
  for(const kind of ['analytics','advertising'])if(next[kind]){try{this.transport.start(kind,{visitorId:this.visitor.id,sessionId:this.session.id,attribution:this.session.attribution});}catch{}}
  for(const kind of ['analytics','advertising'])if(next[kind]&&!this.session.visits?.[kind]&&!this.memoryVisit.has(kind+this.session.id)){
   this.session.visits||={};this.session.visits[kind]=true;this.memoryVisit.add(kind+this.session.id);this.persistSession();
   this.emit('page_view',{},null,null,[kind]);
  }
  if(this.incoming.referral){for(const kind of ['analytics','advertising'])if(next[kind]){const key=kind+JSON.stringify(this.incoming);this.session.referrals||={};if(!this.session.referrals[key]){this.session.referrals[key]=true;this.persistSession();this.emit('referral_visit',{},null,null,[kind]);}}}
 }
 get enabled(){return !!(this.active.analytics||this.active.advertising);}
 ensureSession(){
  const now=this.now();let v=this.visitor||read(this.local,KEYS.visitor);
  if(!v?.id||!Number.isFinite(v.expires)||v.expires<=now)v={id:this.id(),expires:now+(this.config.visitorDays||90)*DAY};
  this.visitor=v;write(this.local,KEYS.visitor,v);
  let s=this.session||read(this.local,KEYS.session);if(!s?.id||!Number.isFinite(s.last)||now-s.last>(this.config.sessionMinutes||30)*60000){s={id:Math.floor(now/1000),key:this.id(),last:now,attribution:this.incoming,visits:{}};}
  if(!this.attributionApplied){if(this.incoming.utm_source!=='direct'||this.incoming.referral)s.attribution=this.incoming;this.attributionApplied=true;}
  this.session=s;this.session.last=now;this.persistSession();
 }
 persistSession(){write(this.local,KEYS.session,this.session);}
 persist(){write(this.sessionStore,KEYS.journal,this.journal);}
 attribution(){return this.enabled&&this.session?this.session.attribution:this.incoming;}
 attempt(runId){if(!runId||!/^[a-zA-Z0-9-]{1,80}$/.test(runId))return null;return this.journal.attempts[runId]||= {seen:{},answers:{},startedAt:null,attribution:this.attribution()};}
 emit(name,params={},runId=null,once=null,only=null){
  if(!this.enabled)return false;this.ensureSession();const a=this.attempt(runId);const targets=(only||['analytics','advertising']).filter(kind=>this.active[kind]&&!(once&&a?.seen[kind+':'+once]));if(!targets.length)return false;for(const kind of targets)if(once&&a)a.seen[kind+':'+once]=true;
  this.journal.counter++;const eventId=this.id();this.persist();
  const payload={...eventAttribution(a?.attribution||this.attribution()),language:this.language(),quiz_version:this.config.quizVersion,quiz_session_id:this.session.key,attempt_id:runId||'',event_id:eventId,...params};
  for(const kind of targets){try{this.transport.send(kind,name,payload);}catch{}}
  return true;
 }
 start(runId){if(!this.enabled)return;this.ensureSession();const a=this.attempt(runId);if(!a)return;if(a.startedAt===null)a.startedAt=this.now();this.emit('quiz_start',{},runId,'start');}
 resume(runId){this.emit('quiz_resume',{},runId,'resume');}
 question(runId,qid){if(this.active.analytics&&/^q[1-7]$/.test(qid))this.emit('question_view',{question_id:qid,question_number:Number(qid[1])},runId,'view:'+qid,['analytics']);}
 answer(runId,id){if(!this.active.analytics||!/^q[1-7]_[a-d]$/.test(id))return;const a=this.attempt(runId);if(!a)return;const qid=id.slice(0,2);if(a.answers[qid]===id)return;const revised=!!a.answers[qid];a.answers[qid]=id;this.emit('answer_select',{question_id:qid,answer_id:id,question_number:Number(qid[1]),answer_revised:revised?1:0},runId,null,['analytics']);}
 complete(runId,result){if(!this.enabled||!CODES.includes(result.winner))return;const a=this.attempt(runId);if(!a)return;const duration=a.startedAt===null||!a.seen['analytics:start']?{}:{duration_ms:Math.max(0,this.now()-a.startedAt)};this.emit('quiz_complete',{archetype_id:result.winner,secondary_id:CODES.includes(result.secondary)?result.secondary:'',start_observed:a.seen['analytics:start']?1:0,...duration},runId,'complete');}
 result(runId,archetype){if(CODES.includes(archetype))this.emit('result_view',{archetype_id:archetype},runId,'result');}
 audio(runId,state,archetype){if(!this.active.analytics||!CODES.includes(archetype))return;const audioKey=runId+':'+archetype+':'+state;if(audioKey===this.lastAudio)return;this.lastAudio=audioKey;if(state==='loading'){this.audioSequence++;return;}const name={playing:'song_play',blocked:'song_playback_blocked',error:'song_playback_failure',missing:'song_unavailable',ended:'song_end'}[state];if(name)this.emit(name,{archetype_id:archetype},runId,`audio:${archetype}:${this.audioSequence}:${state}`,['analytics']);}
 action(runId,name,params={}){if(!['song_replay','share_attempt','share_handoff','share_cancel','share_failure','share_fallback','share_link_copied','share_save_click','ticket_click'].includes(name))return;const k=name+JSON.stringify(params),last=this.lastActions.get(k);if(last!==undefined&&this.now()-last<600)return;this.lastActions.set(k,this.now());this.emit(name,params,runId);}
}
