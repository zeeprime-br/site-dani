const ORIGIN='https://dradanielletelles.com.br';
const closed=s=>new Response(null,{status:s,headers:{'cache-control':'no-store','referrer-policy':'no-referrer'}});
export async function privateBridge(req,env){
 const p=new URL(req.url);
 if(p.pathname!=='/vsl/_receipt')return null;
 if(env.DANIELLE_VSL_READ_BRIDGE!=='on'||p.origin!==ORIGIN||p.search||req.method!=='POST'||
    !/^Bearer [A-Za-z0-9_-]{43}$/.test(req.headers.get('Authorization')||'')||!req.body)return closed(404);
 if(typeof env.DANIELLE_VSL_READER?.fetch!=='function')return closed(503);
 try{
 const up=await env.DANIELLE_VSL_READER.fetch(new Request('https://danielle-reader.invalid/reference',{
  method:'POST',body:req.body,duplex:'half',headers:{Authorization:req.headers.get('Authorization')}
 }));
 if(up.status===404)return closed(404);
 if(up.status!==200)return closed(503);
 return new Response(up.body,{status:200,headers:{'content-type':'application/json','cache-control':'no-store','referrer-policy':'no-referrer'}});
 }catch{return closed(503);}
}