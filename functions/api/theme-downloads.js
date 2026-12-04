const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*@(?:0|[1-9][0-9]{0,8})(?:\.(?:0|[1-9][0-9]{0,8})){2}$/
const memoryCounts = new Map()

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'access-control-allow-origin': '*',
      'access-control-allow-methods': 'GET, POST, OPTIONS',
      'access-control-allow-headers': 'content-type',
    },
  })
}

async function readCount(env, id) {
  const key = `downloads:${id}`
  if (env && env.THEME_DOWNLOADS) {
    const raw = await env.THEME_DOWNLOADS.get(key)
    return raw ? Number.parseInt(raw, 10) || 0 : 0
  }
  return memoryCounts.get(id) || 0
}

async function incrementCount(env, id) {
  const key = `downloads:${id}`
  if (env && env.THEME_DOWNLOADS) {
    const current = await readCount(env, id)
    const next = current + 1
    await env.THEME_DOWNLOADS.put(key, String(next))
    return next
  }
  const next = (memoryCounts.get(id) || 0) + 1
  memoryCounts.set(id, next)
  return next
}

export async function onRequestOptions() {
  return jsonResponse({}, 204)
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url)
  const rawIds = (url.searchParams.get('ids') || '')
    .split(',')
    .map(v => v.trim())
    .filter(v => ID_RE.test(v))
    .slice(0, 100)

  const counts = {}
  await Promise.all(rawIds.map(async (id) => {
    counts[id] = await readCount(env, id)
  }))
  return jsonResponse({ counts })
}

export async function onRequestPost({ request, env }) {
  let body = null
  try {
    body = await request.json()
  } catch {
    return jsonResponse({ error: 'invalid_json' }, 400)
  }
  const id = typeof body?.id === 'string' ? body.id.trim() : ''
  if (!ID_RE.test(id)) {
    return jsonResponse({ error: 'invalid_id' }, 400)
  }
  const count = await incrementCount(env, id)
  return jsonResponse({ id, count })
}
