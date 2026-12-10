// Created only after the corresponding consent. Removing the frame stops its tag runtime.
let initialized=false,kind=null,id=null,stopped=false;
const SAFE_EVENTS=new Set(['page_view','referral_visit','quiz_start','quiz_resume','question_view','answer_select','quiz_complete','result_view','song_play','song_playback_blocked','song_playback_failure','song_unavailable','song_end','song_replay','share_attempt','share_handoff','share_cancel','share_failure','share_fallback','share_link_copied','share_save_click','ticket_click']);
const META_EVENTS=new Set(['page_view','referral_visit','quiz_start','quiz_complete','share_attempt','share_handoff','share_link_copied','share_save_click','ticket_click']);
const META_FIELDS=['language','campaign_source','campaign_medium','campaign_name','campaign_content','origin_campaign','origin_source','origin_content','is_referral','method'];
function script(src){const s=document.createElement('script');s.async=true;s.src=src;s.referrerPolicy='no-referrer';s.onload=()=>parent.postMessage({type:'maliq-tag-ready'},location.origin);s.onerror=()=>parent.postMessage({type:'maliq-tag-failed'},location.origin);document.head.append(s);}
window.addEventListener('message',e=>{
 if(e.source!==parent||e.origin!==location.origin||!e.data||stopped)return;
 const m=e.data;
 if(m.type==='maliq-tag-init'&&!initialized){
  const c=m.config;kind=m.kind;id=kind==='analytics'?c?.ga4?.measurementId:c?.meta?.pixelId;
  if(kind==='analytics'&&!/^G-[A-Z0-9]{4,20}$/.test(id||'')||kind==='advertising'&&!/^\d{5,30}$/.test(id||'')||!['analytics','advertising'].includes(kind))return;
  initialized=true;
  if(kind==='analytics'){
   window.dataLayer=[];window.gtag=function(){dataLayer.push(arguments);};
   gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
   gtag('consent','update',{analytics_storage:'granted'});
   gtag('js',new Date());
   gtag('config',id,{send_page_view:false,client_id:m.context.visitorId,cookie_prefix:'maliq',cookie_expires:(c.visitorDays||90)*86400,cookie_update:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+'/',page_referrer:'',page_title:'MALIQ — Eight Hearts. One Night.',debug_mode:c.ga4.debug===true});
   script('https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id));
  }else{
   const fbq=function(){fbq.callMethod?fbq.callMethod.apply(fbq,arguments):fbq.queue.push(arguments);};fbq.queue=[];fbq.push=fbq;fbq.loaded=true;fbq.version='2.0';window.fbq=window._fbq=fbq;
   fbq('consent','revoke');fbq('set','autoConfig',false,id);fbq('init',id);fbq('consent','grant');
   script('https://connect.facebook.net/en_US/fbevents.js');
  }
 }else if(m.type==='maliq-tag-event'&&initialized&&SAFE_EVENTS.has(m.name)){
  if(kind==='analytics')gtag('event',m.name,{...m.params,page_location:location.origin+'/',page_referrer:'',page_title:'MALIQ — Eight Hearts. One Night.',send_to:id});
  else if(META_EVENTS.has(m.name)){const safe=Object.fromEntries(META_FIELDS.filter(k=>m.params[k]!==undefined).map(k=>[k,m.params[k]]));fbq('trackSingleCustom',id,m.name,safe,{eventID:m.params.event_id});}
 }else if(m.type==='maliq-tag-stop'){
  stopped=true;if(kind==='analytics')window['ga-disable-'+id]=true;else if(window.fbq)fbq('consent','revoke');
 }
});
parent.postMessage({type:'maliq-tag-frame-loaded'},location.origin);
