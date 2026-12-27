// Relais de notifications de Ski Pyrénées. Il transmet au service de notification du téléphone un message
// déjà chiffré et signé par l'appli. Il ne garde rien, ne peut rien lire, et n'accepte que ces destinations.
const SERVICES = /^(web\.push\.apple\.com|fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.notify\.windows\.com)$/;
export default {
  async fetch(q, env) {
    const origine = env.ORIGINE, h = { 'Access-Control-Allow-Origin': origine, 'Vary': 'Origin' }, non = (s, t) => new Response(t, { status: s, headers: h });
    if (q.method === 'GET') return non(200, 'Relais de notifications Ski Pyrénées : en marche.');
    if (q.method !== 'POST') return non(405, 'POST seulement');
    if (q.headers.get('Origin') !== origine) return non(403, 'origine refusée');
    if (+q.headers.get('Content-Length') > 9000) return non(413, 'trop long');
    let m, u, corps; try { const t = await q.text(); if (t.length > 9000) return non(413, 'trop long'); m = JSON.parse(t); u = new URL(m.vers); corps = Uint8Array.from(atob(m.corps), c => c.charCodeAt(0)); } catch { return non(400, 'illisible'); }
    if (u.protocol !== 'https:' || u.port || u.username || !SERVICES.test(u.hostname)) return non(400, 'destination refusée');
    if (typeof m.auth !== 'string' || !/^vapid t=[\w.-]+, ?k=[\w-]+$/.test(m.auth)) return non(400, 'signature absente');
    const e = { 'Authorization': m.auth, 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', 'TTL': String(Math.min(86400, Math.max(0, m.ttl | 0))), 'Urgency': 'high' };
    if (/^[\w-]{1,32}$/.test(m.sujet || '')) e.Topic = m.sujet;
    try { const r = await fetch(u.href, { method: 'POST', headers: e, body: corps, redirect: 'manual' }); return non(r.status >= 200 && r.status < 300 ? 200 : r.status >= 400 ? r.status : 502, 'réponse ' + r.status); } catch { return non(502, 'service injoignable'); }
  }
};
