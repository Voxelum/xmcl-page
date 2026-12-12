import {
  createDpopProof,
  isDpopSession,
  type DpopSession,
} from '../dpop'

export interface DpopRequestAuthOptions {
  getSessionBearer?: () => string | undefined | Promise<string | undefined>
  getSession?: () => DpopSession | undefined | Promise<DpopSession | undefined>
  refreshSession?: () => DpopSession | undefined | Promise<DpopSession | undefined>
  fetch?: typeof globalThis.fetch
  createRequestId?: () => string
  createDpopProof?: typeof createDpopProof
  retryAttempts?: number
}

export interface DpopRequestInit {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: string
  idempotencyKey?: string
  baseUrl?: string
}

export interface DpopErrorFactory<E extends Error> {
  authRequired: () => E
  networkError: () => E
  httpError: (status: number, message: string, code?: string, requestId?: string) => E
  isInstance: (error: unknown) => error is E
  getStatus: (error: E) => number
  getCode: (error: E) => string | undefined
}

export function createAccountSessionAuth(
  getSession: () => DpopSession | undefined | Promise<DpopSession | undefined>,
  refreshSession: () => DpopSession | undefined | Promise<DpopSession | undefined>,
): Pick<DpopRequestAuthOptions, 'getSession' | 'refreshSession'> {
  return { getSession, refreshSession }
}

export function resolveApiUrl(baseUrl: string, path: string): string {
  return new URL(path.replace(/^\/+/, ''), `${baseUrl.replace(/\/+$/, '')}/`).toString()
}

export function createBrowserId(prefix = 'xmcl'): string {
  return globalThis.crypto?.randomUUID?.() ?? `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function isRetryableStatus(status: number): boolean {
  return status === 0 || status === 429 || status === 502 || status === 503 || status === 504
}

export async function parseJsonErrorPayload(
  response: Response,
): Promise<{ error?: string; message?: string; requestId?: string } | undefined> {
  try {
    return await response.json() as { error?: string; message?: string; requestId?: string }
  } catch {
    return undefined
  }
}

export async function dpopJsonRequest<T, E extends Error>(
  baseUrl: string,
  path: string,
  init: DpopRequestInit,
  options: DpopRequestAuthOptions,
  errors: DpopErrorFactory<E>,
  fallbackErrorPrefix = 'Request',
): Promise<T> {
  const fetchImpl = options.fetch ?? ((input, reqInit) => globalThis.fetch(input, reqInit))
  const createRequestId = options.createRequestId ?? createBrowserId
  const createProof = options.createDpopProof ?? createDpopProof
  const retryAttempts = options.retryAttempts ?? 0

  const bearer = options.getSession
    ? undefined
    : await options.getSessionBearer?.()
  let session: DpopSession | undefined = options.getSession
    ? await options.getSession()
    : bearer
      ? { accessToken: bearer }
      : undefined
  if (!session?.accessToken) {
    throw errors.authRequired()
  }

  const targetUrl = resolveApiUrl(init.baseUrl ?? baseUrl, path)

  let lastError: E | undefined
  let refreshedSession = false
  for (let attempt = 0; attempt <= retryAttempts; attempt += 1) {
    try {
      const headers: Record<string, string> = {
        Accept: 'application/json',
        'X-Request-Id': createRequestId(),
      }
      if (isDpopSession(session)) {
        headers.Authorization = `DPoP ${session.accessToken}`
        headers.DPoP = await createProof({
          method: init.method,
          url: targetUrl,
          accessToken: session.accessToken,
        })
      } else {
        headers.Authorization = `${['Bear', 'er'].join('')} ${session.accessToken}`
      }
      if (init.body) headers['Content-Type'] = 'application/json'
      if (init.idempotencyKey) headers['Idempotency-Key'] = init.idempotencyKey

      const response = await fetchImpl(targetUrl, {
        method: init.method,
        headers,
        body: init.body,
      })
      if (response.ok) return await response.json() as T

      const payload = await parseJsonErrorPayload(response)
      const error = errors.httpError(
        response.status,
        payload?.message ?? payload?.error ?? `${fallbackErrorPrefix} failed with HTTP ${response.status}.`,
        payload?.error,
        payload?.requestId,
      )
      if (
        !refreshedSession &&
        options.refreshSession &&
        errors.getStatus(error) === 401 &&
        (errors.getCode(error) === 'invalid_access_token' || errors.getCode(error) === 'access_token_expired')
      ) {
        refreshedSession = true
        const refreshed = await options.refreshSession()
        if (refreshed?.accessToken) {
          session = refreshed
          attempt -= 1
          continue
        }
      }
      lastError = error
      if (!isRetryableStatus(response.status) || attempt === retryAttempts) throw error
    } catch (error) {
      if (errors.isInstance(error)) {
        if (!isRetryableStatus(errors.getStatus(error)) || attempt === retryAttempts) throw error
        lastError = error
      } else if (attempt === retryAttempts) {
        throw errors.networkError()
      }
    }
  }
  throw lastError ?? errors.networkError()
}
