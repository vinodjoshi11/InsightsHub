'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { getDashboard } from '@/lib/client/dashboard.client'
import type { DashboardResponse } from '@/lib/dtos/dashboard.dto'

interface UseDashboardResult {
  data: DashboardResponse | null
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useDashboard(): UseDashboardResult {
  const [data, setData] = useState<DashboardResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const doFetch = useCallback(async () => {
    // Cancel any in-flight request (handles StrictMode double-invoke + manual refetch)
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setLoading(true)
    setError(null)

    try {
      const result = await getDashboard(controller.signal)
      setData(result)
    } catch (err) {
      if ((err as { name?: string }).name === 'AbortError') return
      setError(err instanceof Error ? err.message : 'Failed to load dashboard')
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }, []) // stable — no deps that change

  useEffect(() => {
    void doFetch()
    return () => abortRef.current?.abort()
  }, [doFetch])

  return { data, loading, error, refetch: doFetch }
}
