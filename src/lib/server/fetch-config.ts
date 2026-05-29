import 'server-only'

import { FETCH_TIMEOUT_MS } from '@/constants/app-constants'

/**
 * Server-side fetch configuration.
 * Used for Next.js server components and API route handlers
 * calling internal or external services.
 */

export interface ServerFetchConfig {
  baseUrl: string
  defaultHeaders: Record<string, string>
  timeout: number
}

const internalBaseUrl =
  process.env.INTERNAL_API_BASE_URL ??
  `http://localhost:${process.env.PORT ?? 3000}`

export const serverFetchConfig: ServerFetchConfig = {
  baseUrl: internalBaseUrl,
  defaultHeaders: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'x-internal-request': '1'
  },
  timeout: FETCH_TIMEOUT_MS
}

export type CacheStrategy =
  | { type: 'no-store' }
  | { type: 'force-cache' }
  | { type: 'revalidate'; seconds: number }

export interface ServerRequestOptions extends Omit<RequestInit, 'method' | 'body' | 'cache'> {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  params?: Record<string, string | number | boolean>
  cacheStrategy?: CacheStrategy
  timeout?: number
}

function buildNextCache(cache?: CacheStrategy): RequestInit {
  if (!cache || cache.type === 'no-store') {
    return { cache: 'no-store' }
  }
  if (cache.type === 'force-cache') {
    return { cache: 'force-cache' }
  }
  // revalidate
  return { next: { revalidate: cache.seconds } }
}

/**
 * Core server fetch wrapper with timeout, base URL, cache control, and error handling.
 */
export async function serverFetch<T>(
  path: string,
  options: ServerRequestOptions = {}
): Promise<T> {
  const {
    method = 'GET',
    body,
    params,
    cacheStrategy,
    timeout = serverFetchConfig.timeout,
    headers,
    ...rest
  } = options

  const url = new URL(path, serverFetchConfig.baseUrl)
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, String(value))
    })
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(url.toString(), {
      method,
      headers: {
        ...serverFetchConfig.defaultHeaders,
        ...(headers as Record<string, string>)
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
      ...buildNextCache(cacheStrategy),
      ...rest
    })

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({})) as { error?: string }
      throw new Error(errorBody.error ?? `Server request failed (${response.status})`)
    }

    return response.json() as Promise<T>
  } finally {
    clearTimeout(timer)
  }
}
