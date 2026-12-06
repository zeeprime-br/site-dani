import assert from 'node:assert/strict';
import {reportVslClick} from '../workers/vsl/danielle-vsl-meta-cta.mjs';
const site='https://dradanielletelles.com.br';
const now=1700000000000;
const click='synthetic_test_only_12345';
const body=JSON.stringify({click,landed:now-1000});
const env={DANI_META_CTA:'on',DANI_META_CTA_TOKEN:'offline-mock-only'};
let sent=[];
function call(options={},upstream=()=>Response.json({events_received:1})){
 const h={'Origin':site,'Sec-Fetch-Site':'same-origin','Content-Type':'application/json','User-Agent':'Offline test',...options.headers};
 for(const k of Object.keys(h))if(h[k]===null)delete h[k];
 const req=new Request(site+'/vsl/_cta-event',{method:'POST',headers:h,body:options.body??body});
 return reportVslClick(req,env,{waitUntil:()=>{}},{now:()=>now,io:async (url,opts)=>{
   sent.push({url,body:JSON.parse(opts.body)}); return upstream();
 }});
}
assert.equal((await call()).status,204,'valid body without Content-Length');
assert.equal((await call({headers:{'Sec-Fetch-Site':null}})).status,204,'legacy browser can still prove same-origin via Origin');
assert.equal((await call({headers:{'Content-Length':String(body.length)}})).status,204);
assert.equal(sent[0].url,'https://graph.facebook.com/v25.0/1272192747867066/events');
const e=sent[0].body.data[0];
assert.equal(e.event_name,'WhatsAppButtonClick');
assert.equal(e.action_source,'website');
assert.equal(e.event_source_url,site+'/vsl');
assert.deepEqual(Object.keys(e.user_data).sort(),['client_user_agent','fbc']);
assert.equal(e.event_id,sent[1].body.data[0].event_id,'same click has stable deduplication key');
for(const opts of [{headers:{Origin:'https://elsewhere.invalid'}},{headers:{Origin:null}},{headers:{'Sec-Fetch-Site':'cross-site'}}]){
  assert.equal((await call(opts)).status,403);
}
for(const opts of [{body:'x'.repeat(901)},{body:'{'},{headers:{'Content-Length':'999'}},{body:body.replace(click,'bad')}]) {
  assert.equal((await call(opts)).status,400);
}
assert.equal(sent.length,3,'rejected requests cannot reach Meta');
assert.equal((await call({},()=>Response.json({error:{message:'offline rejection'}},{status:400}))).status,502);
assert.equal((await call({},()=>Response.json({events_received:0}))).status,502);
assert.equal((await call({},()=>new Response('{}',{status:200}))).status,502);
assert.equal((await call({},()=>{throw new Error('offline timeout')})).status,502);
console.log('Offline Meta CTA: accepted, rejected, origin, streaming bounds and deduplication OK');
