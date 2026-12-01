import {reportVslClick} from "./danielle-vsl-meta-cta.mjs";
import {privateBridge} from "./danielle-vsl-bridge.mjs";
import attributionHtml from "./demo-attribution-html.bin";
import {emitVslReference} from "./danielle-vsl-router.mjs";
import attributionApp from "./demo-attribution-app.bin";
import uxCss from "./demo-ux-css.bin";
import player from "./demo-player.bin";
import poster from "./demo-vsl-poster.bin";
import body0 from "./demo-00.bin";
import body1 from "./demo-01.bin";
import body2 from "./demo-02.bin";
import body3 from "./demo-03.bin";
import body4 from "./demo-04.bin";
import body5 from "./demo-05.bin";
import body6 from "./demo-06.bin";
import body7 from "./demo-07.bin";
import body8 from "./demo-08.bin";
import body9 from "./demo-09.bin";
const resources = {
  "/vsl/_/assets/images/vsl-poster-r1.webp": {body: poster, type: "image/webp", etag: '"ff820483bf54ac266d1ab494a164114634d3561fd5e2c3f00d1d62b046b050f9"'},
  "/vsl/_/src/styles-ux-r1.css": {body: uxCss, type: "text/css; charset=utf-8", etag: '"b3222ffeea8f66f65964b8f1ac9b63b2ec5a493efa868fc2e86735b94fcae064"'},
  "/vsl/_/src/player-r1.mjs": {body: player, type: "text/javascript; charset=utf-8", etag: '"1c136b0d2ea4d412abb5cf45c90730bae6c1765254fec1f44b440c516d811f89"'},
  "/vsl": {body: body0, type: "text/html; charset=utf-8", etag: '"50ef8bb8980d013510d7d6d9dfbb9b5784731065b802cac726203e6e592de78c"'},
  "/vsl/_/src/styles.css": {body: body1, type: "text/css; charset=utf-8", etag: '"0703382cd5b27bbdb164c1b490cc4018fe66081d137c52f60352928ccaa11dea"'},
  "/vsl/_/src/app.mjs": {body: body2, type: "text/javascript; charset=utf-8", etag: '"3f954eccacf1723e4fa1355eaea9b059aa772454adfdcd0fe74a93b3d6a1e04e"'},
  "/vsl/_/src/app-native-v1.mjs": {body: body2, type: "text/javascript; charset=utf-8", etag: '"3f954eccacf1723e4fa1355eaea9b059aa772454adfdcd0fe74a93b3d6a1e04e"'},
  "/vsl/_/src/app-native-meta-v1.mjs": {body: body2, type: "text/javascript; charset=utf-8", etag: '"3f954eccacf1723e4fa1355eaea9b059aa772454adfdcd0fe74a93b3d6a1e04e"'},
  "/vsl/_/src/config.mjs": {body: body3, type: "text/javascript; charset=utf-8", etag: '"17ba573b421b9eed0d0a66ddb7620bd6917fce8ec368defaee3e1afea173443d"'},
  "/vsl/_/src/analytics-config.mjs": {body: body4, type: "text/javascript; charset=utf-8", etag: '"e25982104e7e923c6190c13a06f5a04b9977c923303c98ccdfd0daf63a54eb31"'},
  "/vsl/_/src/consent-runtime.mjs": {body: body5, type: "text/javascript; charset=utf-8", etag: '"13c3a6b45ae84b3ff27551fbd208ada2e39fac37a4807d83603534f5e1ad9247"'},
  "/vsl/_/src/vendor/web_acquisition.js": {body: body6, type: "text/javascript; charset=utf-8", etag: '"eda635a0aa1d71488bed5d1972ed71e155ffa073874a7a1f7c8713d9eb0d8130"'},
  "/vsl/_/assets/images/dani-profissional-3.webp": {body: body7, type: "image/webp", etag: '"1a789f4aaddec4432bfac38e987855f1cdffa3bcf5e19a97f12b6d04d2f1cf6c"'},
  "/vsl/_/assets/images/camila-antes-depois.webp": {body: body8, type: "image/webp", etag: '"ce61945de7aee3b5e4871bfc4b4cb06cddeae5f1afdbaf08ca6f5e99d7d8c93c"'},
  "/vsl/_/assets/images/isabelle-antes-depois.webp": {body: body9, type: "image/webp", etag: '"8a1a8b8009ea30d06caec140642a6d60e174664e8979a19d4f6986315541b732"'}
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const enabled = env.DANIELLE_VSL_ATTRIBUTION === "on";
    if (["dradanielletelles.com.br", "www.dradanielletelles.com.br"].includes(url.hostname) &&
        ["GET", "HEAD"].includes(request.method) && url.pathname === "/vsl/") {
      url.pathname = "/vsl";
      return Response.redirect(url.toString(), 308);
    }
    if(url.pathname === "/vsl/_cta-event"){const cta=await reportVslClick(request,env,ctx);if(cta)return cta;}
    if (url.pathname === "/vsl/_receipt") {
      const r = await privateBridge(request, env);
      if (r) return r;
    }

    if (enabled && url.pathname === "/vsl/_reference") {
      const response = await emitVslReference(request, env);
      if (response) return response;
    }
    if (!['dradanielletelles.com.br', 'www.dradanielletelles.com.br'].includes(url.hostname)
        || !['GET', 'HEAD'].includes(request.method) || !Object.hasOwn(resources, url.pathname)) {
      return env.SITE_ASSETS.fetch(request);
    }
    const resource = enabled && url.pathname === "/vsl" ? {...resources[url.pathname],body:attributionHtml,etag:'"24ee538cd725bd032c47b384b9aab94ae9921412bec77601a11224f013b5496f"'} : enabled && ["/vsl/_/src/app.mjs","/vsl/_/src/app-native-v1.mjs","/vsl/_/src/app-native-meta-v1.mjs"].includes(url.pathname) ? {...resources[url.pathname],body:attributionApp,etag:'"50c99bcf3b6c1ec39b507095ea605f55d8a044473a010ab46f8530f04e9f7b28"'} : resources[url.pathname];
    return new Response(request.method === 'HEAD' ? null : resource.body, {status: 200, headers: {
      'Content-Type': resource.type,
      'Content-Length': String(resource.body.byteLength),
      'ETag': resource.etag,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...(url.pathname === '/vsl' ? {
        'Content-Security-Policy': `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; frame-src 'none'; media-src https://media.dradanielletelles.com.br; connect-src ${enabled ? "'self'" : "'none'"}; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
        'Referrer-Policy': 'no-referrer',
        'X-Robots-Tag': 'noindex, nofollow'
      } : {})
    }});
  }
};
