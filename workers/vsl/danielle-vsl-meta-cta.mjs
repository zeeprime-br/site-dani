const SITE=new Set(['dradanielletelles.com.br','www.dradanielletelles.com.br']);
const PATH='/vsl/_cta-event', DATASET='1272192747867066', MAX_BODY=900;
const deny=s=>new Response(null,{status:s,headers:{'Cache-Control':'no-store','Referrer-Policy':'no-referrer'}});
// Edge requests may omit Content-Length. Enforce the byte limit even on streamed bodies.
async function readBody(req){
 const r=req.body.getReader(), bytes=new Uint8Array(MAX_BODY);let used=0;
 try{
  for(;;){
   const {done,value}=await r.read();if(done)break;
   if(used+value.byteLength>MAX_BODY){void r.cancel().catch(()=>{});return null;}
   bytes.set(value,used);used+=value.byteLength;
  }
  return new TextDecoder('utf-8',{fatal:true}).decode(bytes.subarray(0,used));
 }finally{r.releaseLock();}
}
export async function reportVslClick(req,env,_ctx,{io=fetch,now=Date.now}={}){
 const u=new URL(req.url);if(u.pathname!==PATH||!SITE.has(u.hostname))return null;
 if(env.DANI_META_CTA!=='on'||!env.DANI_META_CTA_TOKEN)return deny(404);
 const site=req.headers.get('Sec-Fetch-Site'), type=req.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase();
 if(req.method!=='POST'||u.protocol!=='https:'||u.search||req.headers.get('Origin')!==u.origin||(site!==null&&site!=='same-origin')||type!=='application/json')return deny(403);
 const length=req.headers.get('Content-Length');
 if(!req.body||(length!==null&&(!/^\d{1,3}$/.test(length)||Number(length)<15||Number(length)>MAX_BODY)))return deny(400);
 let v;try{const s=await readBody(req);if(s===null)return deny(400);v=JSON.parse(s)}catch{return deny(400)}
 const t=now(),ua=req.headers.get('User-Agent');
 if(!v||Object.keys(v).sort().join(',')!=='click,landed'||typeof v.click!=='string'||!/^[A-Za-z0-9_-]{12,512}$/.test(v.click)||!Number.isSafeInteger(v.landed)||v.landed>t+5000||t-v.landed>7200000||!ua||ua.length>512)return deny(400);
 const bytes=new TextEncoder().encode('danielle-vsl-cta-v1:'+v.click);
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
 const data=[{event_name:'WhatsAppButtonClick',action_source:'website',event_source_url:u.origin+'/vsl',
 event_time:Math.floor(t/1000),event_id:digest,user_data:{fbc:'fb.1.'+Math.min(v.landed,t)+'.'+v.click,client_user_agent:ua}}];
 // The page does not wait for this endpoint before opening WhatsApp.
 // Report only a coarse provider outcome, never IDs, headers or response bodies.
 try{
  const r=await io('https://graph.facebook.com/v25.0/'+DATASET+'/events',{method:'POST',redirect:'error',signal:AbortSignal.timeout(4500),headers:{'Content-Type':'application/json',Authorization:'Bearer '+env.DANI_META_CTA_TOKEN},body:JSON.stringify({data})});
  if(!r.ok){if(r.body)void r.body.cancel().catch(()=>{});console.info('dani_vsl_cta','meta_rejected',r.status);return deny(502);}
  if((await r.json())?.events_received!==1){console.info('dani_vsl_cta','meta_unconfirmed',r.status);return deny(502);}
  console.info('dani_vsl_cta','meta_accepted',r.status);
  return deny(204);
 }catch{console.info('dani_vsl_cta','meta_transport_error');return deny(502);}
}
