import { apiClient } from '@/lib/client/api-client'
import { API_ENDPOINTS } from '@/constants/app-constants'
import type { LoginRequest, LoginResponse } from '@/lib/dtos/auth.dto'

export async function loginRequest(data: LoginRequest): Promise<LoginResponse> {
  return apiClient.post<LoginResponse>(API_ENDPOINTS.v1.auth.login, data)
}
