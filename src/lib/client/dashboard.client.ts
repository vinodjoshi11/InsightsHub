import { apiClient } from '@/lib/client/api-client'
import { API_ENDPOINTS } from '@/constants/app-constants'
import type { DashboardResponse } from '@/lib/dtos/dashboard.dto'

export async function getDashboard(signal?: AbortSignal): Promise<DashboardResponse> {
  return apiClient.get<DashboardResponse>(API_ENDPOINTS.v1.dashboard, { signal })
}
