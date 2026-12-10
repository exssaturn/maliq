export function validDraft(spec, value) {
 if (!value || value.version!==spec.version || !['landing','question','result'].includes(value.phase) || !Number.isInteger(value.index) || value.index<0 || value.index>6 || !Array.isArray(value.answers) || value.answers.length!==7) return false;
 if(!value.answers.every((a,i)=>a===null || spec.questions[i].options.some(o=>o.id===a))) return false;
 if(value.phase==='result' && value.answers.some(a=>a===null)) return false;
 if(value.phase==='question' && value.answers.slice(0,value.index).some(a=>a===null)) return false;
 return true;
}
export function ticketDestination(ticket){try{const u=new URL(ticket.approvedUrl); return u.protocol==='https:' && !u.username && !u.password && ticket.allowedHosts.includes(u.hostname) ? u.href : null;}catch{return null;}}
