const HOSTS=new Set(['dradanielletelles.com.br','www.dradanielletelles.com.br']);
const PATH='/vsl/_reference';
const headers={'Cache-Control':'no-store','Referrer-Policy':'no-referrer'};
const stop=s=>new Response(null,{status:s,headers});
export async function emitVslReference(req, env){
 const u=new URL(req.url);
 if(u.pathname!==PATH||!HOSTS.has(u.hostname)||env.DANIELLE_VSL_ATTRIBUTION!=='on')return null;
 if(req.method!=='POST')return stop(405);
 if(u.protocol!=='https:'||req.headers.get('Origin')!==u.origin||u.search||u.hash||
    (req.headers.has('Sec-Fetch-Site')&&req.headers.get('Sec-Fetch-Site')!=='same-origin'))return stop(403);
 if(req.body!==null){
   if(req.headers.get('content-length')!=='0')return stop(403);
   const stream=req.body.getReader();
   try {
     const item=await stream.read();
     if(!item.done&&(item.value.byteLength!==0||!(await stream.read()).done))return stop(403);
   } catch {return stop(403);} finally {stream.releaseLock();}
 }
 if(typeof env.DANIELLE_VSL_ISSUER?.fetch!=='function')return stop(503);
 try{
   const z=await env.DANIELLE_VSL_ISSUER.fetch(new Request('https://danielle-issuer.invalid/reference',{method:'POST',headers:{Origin:u.origin}}));
   if(z.status===429)return stop(429);
   if(z.status!==200)return stop(503);
   if(!z.headers.get('content-type')?.toLowerCase().startsWith('application/json'))return stop(503);
   const raw=await z.text();if(raw.length>128)return stop(503);
   const v=JSON.parse(raw);
   if(Object.keys(v).length!==1||typeof v.reference!=='string'||!/^[A-Za-z0-9_-]{22}$/.test(v.reference))return stop(503);
   return Response.json({reference:v.reference},{headers});
 }catch{return stop(503);}
}