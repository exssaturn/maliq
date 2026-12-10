export async function loadResource(url,{timeoutMs=15000,kind='json',fetcher=fetch}={}){
 const controller=new AbortController();let timer;
 try{return await Promise.race([(async()=>{const r=await fetcher(url,{signal:controller.signal});if(!r.ok)throw Error('Resource unavailable');return r[kind]();})(),new Promise((_,reject)=>{timer=setTimeout(()=>{controller.abort();reject(Error('Resource timed out'));},timeoutMs);})]);}finally{clearTimeout(timer);}
}
