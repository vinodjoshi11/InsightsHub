import { apiClient } from '@/lib/client/api-client'
import { API_ENDPOINTS } from '@/constants/app-constants'
import type { CustomerListQuery, CustomerListResponse } from '@/lib/dtos/customer.dto'

export async function getCustomers(
  query: CustomerListQuery,
  signal?: AbortSignal
): Promise<CustomerListResponse> {
  const params: Record<string, string | number | boolean> = {
    page: query.page,
    pageSize: query.pageSize,
    status: query.status ?? 'all'
  }
  if (query.search) params.search = query.search
  if (query.sortField) params.sortField = query.sortField
  if (query.sortDirection) params.sortDirection = query.sortDirection

  return apiClient.get<CustomerListResponse>(API_ENDPOINTS.v1.customers, { params, signal })
}

export async function createCustomer(
  data: import('@/lib/dtos/customer.dto').CustomerCreate
): Promise<import('@/lib/dtos/customer.dto').Customer> {
  return apiClient.post<import('@/lib/dtos/customer.dto').Customer>(API_ENDPOINTS.v1.customers, data)
}
