// Only configured marketing codes are retained. Never forward arbitrary URLs or query values.
export const CODES=['P','F','D','C','Q','R','T','S'];
export const UTM_KEYS=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
const code=v=>typeof v==='string'&&/^[a-z0-9_-]{1,64}$/.test(v);
export function approvedValue(config,key,value){return code(value)&&config.allowed?.[key]?.includes(value)?value:'';}
export function captureAttribution(href,referrer,config){
 const out={utm_source:'direct',utm_medium:'none',utm_campaign:'',utm_content:'',utm_term:'',referral:false,ref_type:'',origin_campaign:'',origin_source:'',origin_content:''};
 let u;try{u=new URL(href);}catch{return out;}
 for(const key of UTM_KEYS){const value=approvedValue(config,key,u.searchParams.get(key));if(value)out[key]=value;}
 if(out.utm_source==='direct'&&referrer){try{const host=new URL(referrer).hostname;const own=u.hostname;if(host!==own){out.utm_source=Object.entries(config.referrerGroups||{}).find(([,hosts])=>hosts.some(h=>host===h||host.endsWith('.'+h)))?.[0]||'other_referral';out.utm_medium=out.utm_source==='google'?'organic':'referral';}}catch{}}
 out.referral=config.socialReferrals===true&&u.searchParams.get('ref')==='quiz_share'&&CODES.includes(u.searchParams.get('ref_type'));
 if(out.referral){out.ref_type=u.searchParams.get('ref_type');out.utm_source='quiz_share';out.utm_medium='referral';
 for(const [key,utm]of [['origin_campaign','utm_campaign'],['origin_source','utm_source'],['origin_content','utm_content']])out[key]=approvedValue(config,utm,u.searchParams.get(key));}
 return out;
}
export function shareUrl(base,archetype,language,attribution,config){
 if(!config.socialReferrals||!CODES.includes(archetype))return null;
 try{const u=new URL(base);if(u.protocol!=='https:')return null;u.search='';u.hash='';u.username='';u.password='';
 const params={utm_source:'quiz_share',utm_medium:'referral',utm_campaign:approvedValue(config,'utm_campaign',config.defaultCampaign),ref:'quiz_share',ref_type:archetype,lang:language==='bm'?'bm':'en'};
 for(const [key,utm]of [['origin_campaign','utm_campaign'],['origin_source','utm_source'],['origin_content','utm_content']]){const value=approvedValue(config,utm,attribution[key]||attribution[utm]);if(value&&value!=='quiz_share')params[key]=value;}
 u.search=new URLSearchParams(params).toString();return u.href;}catch{return null;}
}
export function eventAttribution(a){return {campaign_source:a.utm_source,campaign_medium:a.utm_medium,campaign_name:a.utm_campaign,campaign_content:a.utm_content,campaign_term:a.utm_term,is_referral:a.referral?1:0,referral_archetype:a.ref_type,origin_campaign:a.origin_campaign,origin_source:a.origin_source,origin_content:a.origin_content};}
