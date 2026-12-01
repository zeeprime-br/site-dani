const SITE=new Set(['dradanielletelles.com.br','www.dradanielletelles.com.br']);
const PATH='/vsl/_cta-event', DATASET='1272192747867066';
const deny=s=>new Response(null,{status:s,headers:{'Cache-Control':'no-store','Referrer-Policy':'no-referrer'}});
export async function reportVslClick(req,env,ctx,{io=fetch,now=Date.now}={}){
 const u=new URL(req.url);if(u.pathname!==PATH||!SITE.has(u.hostname))return null;
 if(env.DANI_META_CTA!=='on'||!env.DANI_META_CTA_TOKEN)return deny(404);
 if(req.method!=='POST'||u.protocol!=='https:'||u.search||req.headers.get('Origin')!==u.origin||req.headers.get('Sec-Fetch-Site')!=='same-origin'||!req.headers.get('Content-Type')?.startsWith('application/json'))return deny(403);
 const length=Number(req.headers.get('Content-Length'));if(!Number.isInteger(length)||length<15||length>900||!req.body)return deny(400);
 let v;try{const s=await req.text();if(s.length>900)return deny(400);v=JSON.parse(s)}catch{return deny(400)}
 const t=now(),ua=req.headers.get('User-Agent');
 if(!v||Object.keys(v).sort().join(',')!=='click,landed'||typeof v.click!=='string'||!/^[A-Za-z0-9_-]{12,512}$/.test(v.click)||!Number.isSafeInteger(v.landed)||v.landed>t+5000||t-v.landed>7200000||!ua||ua.length>512)return deny(400);
 const bytes=new TextEncoder().encode('danielle-vsl-cta-v1:'+v.click);
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
 const data=[{event_name:'WhatsAppButtonClick',action_source:'website',event_source_url:u.origin+'/vsl',
 event_time:Math.floor(t/1000),event_id:digest,user_data:{fbc:'fb.1.'+Math.min(v.landed,t)+'.'+v.click,client_user_agent:ua}}];
 try{ctx.waitUntil(Promise.resolve(io('https://graph.facebook.com/v25.0/'+DATASET+'/events',{method:'POST',redirect:'error',signal:AbortSignal.timeout(4500),headers:{'Content-Type':'application/json',Authorization:'Bearer '+env.DANI_META_CTA_TOKEN},body:JSON.stringify({data})})).then(async r=>{if(r.body) await r.body.cancel()}).catch(()=>{}));}catch{}
 return deny(202);
}
