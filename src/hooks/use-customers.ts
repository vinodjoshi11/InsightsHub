'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { getCustomers } from '@/lib/client/customers.client'
import type { CustomerListQuery, CustomerListResponse } from '@/lib/dtos/customer.dto'

interface UseCustomersResult {
  data: CustomerListResponse | null
  loading: boolean
  error: string | null
  query: CustomerListQuery
  setQuery: (patch: Partial<CustomerListQuery>) => void
  refetch: () => void
}

const DEFAULT_QUERY: CustomerListQuery = {
  search: '',
  status: 'all',
  page: 1,
  pageSize: 10,
  sortDirection: 'asc'
}

export function useCustomers(): UseCustomersResult {
  const [data, setData] = useState<CustomerListResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQueryState] = useState<CustomerListQuery>(DEFAULT_QUERY)
  const abortRef = useRef<AbortController | null>(null)

  const doFetch = useCallback(async (q: CustomerListQuery) => {
    // Cancel previous in-flight request
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setLoading(true)
    setError(null)

    try {
      const result = await getCustomers(q, controller.signal)
      setData(result)
    } catch (err) {
      if ((err as { name?: string }).name === 'AbortError') return
      setError(err instanceof Error ? err.message : 'Failed to load customers')
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }, []) // stable — query is passed as argument, not a dep

  useEffect(() => {
    void doFetch(query)
    return () => abortRef.current?.abort()
  }, [doFetch, query])

  const setQuery = useCallback((patch: Partial<CustomerListQuery>) => {
    setQueryState((prev) => ({
      ...prev,
      ...patch,
      // reset to page 1 on any filter change unless page is explicitly set
      page: patch.page ?? 1
    }))
  }, [])

  const refetch = useCallback(() => {
    void doFetch(query)
  }, [doFetch, query])

  return { data, loading, error, query, setQuery, refetch }
}
