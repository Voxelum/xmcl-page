const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*@(?:0|[1-9][0-9]{0,8})(?:\.(?:0|[1-9][0-9]{0,8})){2}$/;

if (!globalThis.__xmclThemeDownloads) {
  globalThis.__xmclThemeDownloads = new Map();
}

const memoryCounts = globalThis.__xmclThemeDownloads;

const headers = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': 'content-type',
};

async function upstashCommand(args) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${token}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify(args),
  });
  if (!response.ok) return null;
  const data = await response.json();
  return data ? data.result : null;
}

async function readCount(id) {
  const remote = await upstashCommand(['GET', `xmcl:theme:downloads:${id}`]);
  if (remote !== null) {
    return Number.parseInt(String(remote), 10) || 0;
  }
  return memoryCounts.get(id) || 0;
}

async function incrementCount(id) {
  const remote = await upstashCommand(['INCR', `xmcl:theme:downloads:${id}`]);
  if (remote !== null) {
    const val = Number.parseInt(String(remote), 10) || 0;
    memoryCounts.set(id, val);
    return val;
  }
  const next = (memoryCounts.get(id) || 0) + 1;
  memoryCounts.set(id, next);
  return next;
}

module.exports = async function (context, req) {
  const method = String(req.method || 'GET').toUpperCase();

  if (method === 'OPTIONS') {
    context.res = { status: 204, headers };
    return;
  }

  if (method === 'GET') {
    const raw = String((req.query && req.query.ids) || '');
    const ids = raw
      .split(',')
      .map((v) => v.trim())
      .filter((v) => ID_RE.test(v))
      .slice(0, 100);

    const counts = {};
    await Promise.all(ids.map(async (id) => {
      counts[id] = await readCount(id);
    }));

    context.res = {
      status: 200,
      headers,
      body: JSON.stringify({ counts }),
    };
    return;
  }

  if (method === 'POST') {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        context.res = { status: 400, headers, body: JSON.stringify({ error: 'invalid_json' }) };
        return;
      }
    }
    const id = typeof body?.id === 'string' ? body.id.trim() : '';
    if (!ID_RE.test(id)) {
      context.res = { status: 400, headers, body: JSON.stringify({ error: 'invalid_id' }) };
      return;
    }
    const count = await incrementCount(id);
    context.res = {
      status: 200,
      headers,
      body: JSON.stringify({ id, count }),
    };
    return;
  }

  context.res = { status: 405, headers, body: JSON.stringify({ error: 'method_not_allowed' }) };
};
