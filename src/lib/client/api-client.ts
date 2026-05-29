import { FETCH_TIMEOUT_MS } from '@/constants/app-constants'

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export interface ApiRequestOptions {
  params?: Record<string, string | number | boolean>
  body?: unknown
  token?: string
  timeout?: number
  signal?: AbortSignal
  headers?: Record<string, string>
}

export interface ApiError {
  message: string
  status: number
}

// Token provider — set this once after login so all requests are authenticated
let _tokenProvider: (() => string | null) | null = null

export function setTokenProvider(fn: () => string | null) {
  _tokenProvider = fn
}

function getToken(): string | null {
  return _tokenProvider?.() ?? null
}

function buildUrl(path: string, params?: Record<string, string | number | boolean>): string {
  const base =
    process.env.NEXT_PUBLIC_API_BASE_URL ??
    (typeof window !== 'undefined' ? window.location.origin : '')
  const url = new URL(path, base)
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)))
  }
  return url.toString()
}

async function request<T>(method: HttpMethod, path: string, options: ApiRequestOptions = {}): Promise<T> {
  const { params, body, token, timeout = FETCH_TIMEOUT_MS, signal, headers = {} } = options

  // Per-call signal takes priority, otherwise create one for timeout
  let controller: AbortController | null = null
  let timer: ReturnType<typeof setTimeout> | null = null
  let resolvedSignal = signal

  if (!signal) {
    controller = new AbortController()
    timer = setTimeout(() => controller!.abort(), timeout)
    resolvedSignal = controller.signal
  }

  const authToken = token ?? getToken()
  const authHeader: Record<string, string> = authToken
    ? { Authorization: `Bearer ${authToken}` }
    : {}

  try {
    const response = await fetch(buildUrl(path, params), {
      method,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...authHeader,
        ...headers
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: resolvedSignal
    })

    if (!response.ok) {
      const errBody = await response.json().catch(() => ({})) as { error?: string }
      const message = errBody.error ?? `Request failed (${response.status})`
      const err = new Error(message) as Error & { status: number }
      err.status = response.status
      throw err
    }

    // 204 No Content
    if (response.status === 204) return undefined as T

    return response.json() as Promise<T>
  } finally {
    if (timer) clearTimeout(timer)
  }
}

// ─── Convenience methods ──────────────────────────────────────────────────────

export const apiClient = {
  get<T>(path: string, options?: ApiRequestOptions) {
    return request<T>('GET', path, options)
  },
  post<T>(path: string, body: unknown, options?: ApiRequestOptions) {
    return request<T>('POST', path, { ...options, body })
  },
  put<T>(path: string, body: unknown, options?: ApiRequestOptions) {
    return request<T>('PUT', path, { ...options, body })
  },
  patch<T>(path: string, body: unknown, options?: ApiRequestOptions) {
    return request<T>('PATCH', path, { ...options, body })
  },
  delete<T>(path: string, options?: ApiRequestOptions) {
    return request<T>('DELETE', path, options)
  }
}

/** Legacy helper — kept for backward compat */
export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  return apiClient.get<T>(url, { headers: init?.headers as Record<string, string> })
}
