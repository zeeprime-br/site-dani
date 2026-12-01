import assert from 'node:assert/strict';
import test from 'node:test';
import vsl from '../workers/vsl/index.mjs';

const site = 'https://dradanielletelles.com.br';
const env = {
  DANIELLE_VSL_ATTRIBUTION: 'on',
  DANIELLE_VSL_READ_BRIDGE: 'on',
  DANI_META_CTA: 'on',
  SITE_ASSETS: {fetch: (r) => new Response(new URL(r.url).pathname, {headers:{'x-static-test':'1'}})},
};
const run = (path, init) => vsl.fetch(new Request(site + path, init), env, {});
test('home and both current funnel URLs pass through to the current asset bundle', async () => {
  for (const path of ['/', '/7-dias-mais-leve/', '/bio/', '/depoimentos/', '/desafio-emagreca-ate-a-primavera/']) {
    const r = await run(path);
    assert.equal(r.headers.get('x-static-test'),'1');
    assert.equal(await r.text(),path);
  }
});
test('VSL has video and no unrelated redirect; canonical redirect retains attribution parameters', async () => {
  for (const host of [site, 'https://www.dradanielletelles.com.br']) {
    const r = await vsl.fetch(new Request(host + '/vsl?utm_source=meta'), env, {});
    assert.equal(r.status,200);
    assert.match(r.headers.get('content-security-policy'),/media-src https:\/\/media\.dradanielletelles\.com\.br/);
    assert.match(await r.text(),/media\.dradanielletelles\.com\.br\/vsl\/[a-f\d]{64}\/vsl-web\.mp4/);
  }
  const slash = await run('/vsl/?utm_source=meta&fbclid=test-only');
  assert.equal(slash.status,308);
  assert.equal(slash.headers.get('location'),site+'/vsl?utm_source=meta&fbclid=test-only');
});
test('VSL player, css and poster served; unsupported origin denied for reference route', async () => {
  for (const [path,mime] of [['src/player-r1.mjs','text/javascript'],['src/styles-ux-r1.css','text/css'],['assets/images/vsl-poster-r1.webp','image/webp']]) {
    const r = await run('/vsl/_/'+path);
    assert.equal(r.status,200);
    assert.ok(r.headers.get('content-type').startsWith(mime));
    assert.ok((await r.arrayBuffer()).byteLength>0);
  }
  const r = await run('/vsl/_reference',{method:'POST',headers:{origin:'https://example.invalid'}});
  assert.equal(r.status,403);
});
