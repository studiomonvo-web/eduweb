import * as sendReveal from './src/api/send-reveal.js';
import * as verifyReveal from './src/api/verify-reveal.js';
import * as entitlement from './src/api/entitlement.js';
import * as uploadProof from './src/api/upload-proof.js';
import * as trakteerWebhook from './src/api/trakteer-webhook.js';
import * as resendWebhook from './src/api/resend-webhook.js';
import * as admin from './src/api/admin.js';
import * as redeem from './src/api/redeem.js';

const json = (obj, status = 200) => new Response(JSON.stringify(obj), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
});

// Cloudflare Worker untuk EduCatch: API reveal/trakteer + static assets dari public/.
// Migrasikan dari Cloudflare Pages Functions (functions/) ke Worker.
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    if (path === '/send-reveal') {
      if (method === 'POST') return sendReveal.onRequestPost({ request, env, ctx });
      if (method === 'GET') return sendReveal.onRequestGet();
      return json({ ok: false, error: 'method not allowed' }, 405);
    }
    if (path === '/verify-reveal') {
      if (method === 'POST') return verifyReveal.onRequestPost({ request, env, ctx });
      if (method === 'GET') return verifyReveal.onRequestGet();
      return json({ ok: false, error: 'method not allowed' }, 405);
    }
    if (path === '/entitlement') {
      if (method === 'POST') return entitlement.onRequestPost({ request, env, ctx });
      if (method === 'GET') return entitlement.onRequestGet();
      return json({ ok: false, error: 'method not allowed' }, 405);
    }
    if (path === '/upload-proof') {
      if (method === 'POST') return uploadProof.onRequestPost({ request, env, ctx });
      if (method === 'GET') return uploadProof.onRequestGet();
      return json({ ok: false, error: 'method not allowed' }, 405);
    }
    if (path === '/trakteer-webhook') {
      return trakteerWebhook.onRequest({ request, env, ctx });
    }
    if (path === '/resend-webhook') {
      return resendWebhook.onRequest({ request, env, ctx });
    }
    if (path === '/redeem') {
      if (method === 'POST') return redeem.onRequestPost({ request, env, ctx });
      if (method === 'GET') return redeem.onRequestGet();
      return json({ ok: false, error: 'method not allowed' }, 405);
    }
    if (path.startsWith('/admin/codes')) {
      if (method === 'GET') return admin.onRequestGet({ request, env, ctx });
      if (method === 'POST') return admin.onRequestPost({ request, env, ctx });
      return json({ ok: false, error: 'method not allowed' }, 405);
    }

    // /admin -> admin.html
    if (path === '/admin' || path === '/admin/') {
      return env.ASSETS.fetch(new URL('/admin.html', request));
    }

    // static assets dari public/; fallback ke index.html untuk navigasi SPA
    const asset = await env.ASSETS.fetch(request);
    if (asset.status !== 404) return asset;
    if (method === 'GET' || method === 'HEAD') {
      return env.ASSETS.fetch(new URL('/index.html', request));
    }
    return new Response('Not found', { status: 404 });
  },
};
