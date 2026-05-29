import { NextResponse } from 'next/server'
import { customerListQuerySchema, customerListResponseSchema } from '@/lib/dtos/customer.dto'
import { getCustomers } from '@/lib/services/customer.service'
import { createRouteHandler } from '@/lib/utils/route-handler.util'

export const GET = createRouteHandler({
  queryParamsSchema: customerListQuerySchema,
  errorMessage: 'Failed to load customers',
  requestHandler: async ({ queryParamsDto }) => {
    const data = await getCustomers(queryParamsDto)
    const payload = customerListResponseSchema.parse(data)
    return NextResponse.json(payload)
  }
})
