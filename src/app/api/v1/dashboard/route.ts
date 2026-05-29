import { NextResponse } from 'next/server'
import { dashboardResponseSchema } from '@/lib/dtos/dashboard.dto'
import { getDashboardData } from '@/lib/services/dashboard.service'
import { createRouteHandler } from '@/lib/utils/route-handler.util'

export const GET = createRouteHandler({
  errorMessage: 'Failed to load dashboard data',
  requestHandler: async () => {
    const data = await getDashboardData()
    const payload = dashboardResponseSchema.parse(data)
    return NextResponse.json(payload)
  }
})
