import http from 'node:http';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';

export const ORIGIN = 'https://crrz.org';
const DAY = 86400000;
const MIN_RESPONSES = 10;

class HttpError extends Error {
  constructor(status, code) { super(code); this.status = status; this.code = code; }
}
const fail = (status, code) => { throw new HttpError(status, code); };
const hash = (s) => crypto.createHash('sha256').update(s).digest('hex');
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
function only(body, keys) {
  if (!isObj(body) || Object.keys(body).some((k) => !keys.includes(k))) fail(400, 'invalid_request');
}

export function createApp({ store, questions, now = () => Date.now() }) {
  const salt = crypto.randomBytes(32);
  const buckets = new Map();

  function limit(key, max, windowMs) {
    const t = now();
    let b = buckets.get(key);
    if (!b || b.reset <= t) { b = { count: 0, reset: t + windowMs }; buckets.set(key, b); }
    b.count++;
    if (b.count > max) fail(429, 'rate_limited');
  }
  const cleanup = setInterval(() => {
    const t = now();
    for (const [k, b] of buckets) if (b.reset <= t) buckets.delete(k);
  }, 60000);
  cleanup.unref();

  function validateAnswers(a) {
    if (!isObj(a)) fail(400, 'invalid_answers');
    if (Object.keys(a).length !== questions.length) fail(400, 'invalid_answers');
    const out = {};
    for (const q of questions) {
      if (!Object.hasOwn(a, q.id)) fail(400, 'invalid_answers');
      const v = a[q.id];
      if (!Array.isArray(v) || v.length < 1 || v.length > q.options.length + 1) fail(400, 'invalid_answers');
      if (new Set(v).size !== v.length) fail(400, 'invalid_answers');
      if (v.some((x) => typeof x !== 'string' || !(q.options.includes(x) || x === 'skip'))) fail(400, 'invalid_answers');
      if ((!q.multi || v.includes('skip')) && v.length !== 1) fail(400, 'invalid_answers');
      out[q.id] = v;
    }
    return out;
  }

  function checkId(id) {
    if (typeof id !== 'string' || !/^[A-Za-z0-9_-]{22}$/.test(id)) fail(404, 'not_found');
  }
  function validDoc(doc) {
    if (!doc || doc.expiresAt <= now()) fail(404, 'not_found');
    return doc;
  }
  function authorize(doc, req) {
    const h = req.headers.authorization || '';
    const token = h.startsWith('Bearer ') ? h.slice(7) : '';
    if (!token || token.length > 100) fail(403, 'forbidden');
    const a = Buffer.from(hash(token), 'hex');
    const b = Buffer.from(doc.adminHash, 'hex');
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) fail(403, 'forbidden');
  }

  function report(doc) {
    if (!doc.closed) return { closed: false, ready: doc.count >= MIN_RESPONSES };
    if (doc.count < MIN_RESPONSES) return { closed: true, insufficient: true };
    const results = {};
    for (const q of questions) {
      const values = [...q.options, 'skip'];
      const row = {};
      const hidden = new Set();
      for (const v of values) {
        const c = doc.counts?.[q.id]?.[v] || 0;
        if (c > 0 && c < 5) hidden.add(v);
      }
      // Complementary suppression: a single hidden value could be derived from the total.
      if (hidden.size === 1) {
        const candidates = values
          .filter((v) => !hidden.has(v) && (doc.counts?.[q.id]?.[v] || 0) > 0)
          .sort((a, b) => (doc.counts[q.id][a] || 0) - (doc.counts[q.id][b] || 0));
        if (candidates.length) hidden.add(candidates[0]);
      }
      for (const v of values) row[v] = hidden.has(v) ? null : (doc.counts?.[q.id]?.[v] || 0);
      results[q.id] = row;
    }
    return { closed: true, total: doc.count, results };
  }

  async function readBody(req) {
    if (!(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) fail(415, 'unsupported_media_type');
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 16384) fail(413, 'too_large');
      chunks.push(chunk);
    }
    try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
    catch { fail(400, 'invalid_json'); }
  }

  function text(v, max, required = false) {
    if (v === undefined && !required) return '';
    if (typeof v !== 'string') fail(400, 'invalid_request');
    const s = v.trim();
    if ((required && !s) || s.length > max) fail(400, 'invalid_request');
    return s;
  }

  async function handle(route, body, req, client) {
    if (route === '/api/surveys') {
      only(body, []);
      limit('create:' + client, 10, 60 * 60000);
      limit('create:global', 300, DAY);
      const id = crypto.randomBytes(16).toString('base64url');
      const adminToken = crypto.randomBytes(32).toString('base64url');
      const expiresAt = now() + 30 * DAY;
      await store.create('shadowAiResponses', id, { adminHash: hash(adminToken), count: 0, counts: {}, closed: false, expiresAt });
      return { id, adminToken, expiresAt };
    }

    if (route === '/api/surveys/status') {
      only(body, ['id']); checkId(body.id);
      limit('read:' + client, 120, 10 * 60000);
      const doc = validDoc(await store.get('shadowAiResponses', body.id));
      return { closed: doc.closed };
    }

    if (route === '/api/surveys/respond') {
      only(body, ['id', 'answers']); checkId(body.id);
      const answers = validateAnswers(body.answers);
      limit('respond:' + client, 60, 60 * 60000);
      limit('respond:global', 5000, DAY);
      await store.update('shadowAiResponses', body.id, (d) => {
        const doc = validDoc(d);
        if (doc.closed) fail(409, 'closed');
        if (doc.count >= 1000) fail(409, 'closed');
        const counts = doc.counts || {};
        for (const q of questions) {
          counts[q.id] = counts[q.id] || {};
          for (const v of answers[q.id]) counts[q.id][v] = (counts[q.id][v] || 0) + 1;
        }
        return { ...doc, count: doc.count + 1, counts };
      });
      return { ok: true };
    }

    if (route === '/api/surveys/admin') {
      only(body, ['id', 'action']); checkId(body.id);
      if (!['view', 'close', 'delete'].includes(body.action)) fail(400, 'invalid_request');
      limit('admin:' + client, 120, 10 * 60000);
      const result = await store.update('shadowAiResponses', body.id, (d) => {
        const doc = validDoc(d);
        authorize(doc, req);
        if (body.action === 'delete') return null;
        if (body.action === 'close' && !doc.closed) {
          // Below the threshold, closing discards all collected answers.
          if (doc.count < MIN_RESPONSES) return { ...doc, closed: true, count: 0, counts: {} };
          return { ...doc, closed: true };
        }
        return doc;
      });
      return body.action === 'delete' ? { ok: true } : report(result);
    }

    if (route === '/api/leads') {
      only(body, ['email', 'name', 'company', 'message', 'service', 'lang', 'consent', 'website']);
      limit('lead:' + client, 5, 60 * 60000);
      if (body.website) return { ok: true };
      limit('lead:global', 200, DAY);
      const email = text(body.email, 254, true);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail(400, 'invalid_email');
      if (!['shadow-ai', 'agent-config-scan'].includes(body.service)) fail(400, 'invalid_request');
      if (!['en', 'sl', 'de'].includes(body.lang) || body.consent !== true) fail(400, 'invalid_request');
      const id = crypto.randomUUID();
      await store.create('leads', id, {
        email,
        name: text(body.name, 120),
        company: text(body.company, 160),
        message: text(body.message, 3000),
        service: body.service,
        lang: body.lang,
        createdAt: new Date(now()).toISOString(),
        expiresAt: now() + 180 * DAY,
      });
      return { ok: true };
    }
    fail(404, 'not_found');
  }

  const srv = http.createServer(async (req, res) => {
    const origin = req.headers.origin;
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Vary', 'Origin');
    res.setHeader('Referrer-Policy', 'no-referrer');
    const send = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(data));
    };
    try {
      const route = (req.url || '').split('?')[0];
      if (req.method === 'GET' && route === '/health') return send(200, { ok: true });
      if (origin !== ORIGIN) fail(403, 'origin_not_allowed');
      res.setHeader('Access-Control-Allow-Origin', ORIGIN);
      if (req.method === 'OPTIONS') {
        res.writeHead(204, {
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
          'Access-Control-Max-Age': '600',
        });
        return res.end();
      }
      if (req.method !== 'POST') fail(405, 'method_not_allowed');
      // Cloud Run appends the connecting client address to X-Forwarded-For.
      const forwarded = String(req.headers['x-forwarded-for'] || '').split(',').map((x) => x.trim()).filter(Boolean);
      const ip = forwarded.at(-1) || req.socket.remoteAddress || '';
      const client = crypto.createHmac('sha256', salt).update(ip).digest('hex');
      limit('all:' + client, 200, 10 * 60000);
      const body = await readBody(req);
      const result = await handle(route, body, req, client);
      send(200, result);
    } catch (e) {
      if (e instanceof HttpError) {
        if (e.status === 429) res.setHeader('Retry-After', '60');
        return send(e.status, { error: e.code });
      }
      // Do not log request bodies, identifiers or personal data.
      console.error('request_failed', e?.code || e?.name || 'error');
      if (!res.headersSent) send(500, { error: 'server_error' });
    }
  });
  srv.requestTimeout = 15000;
  srv.headersTimeout = 10000;
  srv.on('close', () => clearInterval(cleanup));
  return srv;
}

async function firestoreStore() {
  const { Firestore, Timestamp } = await import('@google-cloud/firestore');
  const db = new Firestore();
  const encode = (d) => ({ ...d, expiresAt: Timestamp.fromMillis(d.expiresAt) });
  const decode = (snap) => snap.exists ? { ...snap.data(), expiresAt: snap.data().expiresAt.toMillis() } : null;
  return {
    async create(c, id, d) { await db.collection(c).doc(id).create(encode(d)); },
    async get(c, id) { return decode(await db.collection(c).doc(id).get()); },
    async update(c, id, fn) {
      const ref = db.collection(c).doc(id);
      return db.runTransaction(async (tx) => {
        const next = fn(decode(await tx.get(ref)));
        if (next === null) tx.delete(ref); else tx.set(ref, encode(next));
        return next;
      });
    },
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const schema = JSON.parse(await (await import('node:fs/promises')).readFile(new URL('./schema.json', import.meta.url), 'utf8'));
  const store = await firestoreStore();
  const port = Number(process.env.PORT || 8080);
  createApp({ store, questions: schema }).listen(port, '0.0.0.0', () => console.log('listening'));
}
