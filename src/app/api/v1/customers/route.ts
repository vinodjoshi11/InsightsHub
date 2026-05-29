import { NextResponse } from 'next/server'
import { customerListQuerySchema, customerListResponseSchema } from '@/lib/dtos/customer.dto'
import * as getCustomersService from '@/lib/services/customer.service'
import { createRouteHandler } from '@/lib/utils/route-handler.util'

export const GET = createRouteHandler({
  queryParamsSchema: customerListQuerySchema,
  errorMessage: 'Failed to load customers',
  requestHandler: async ({ queryParamsDto }) => {
    const data = await getCustomersService.getCustomers(queryParamsDto)
    const payload = customerListResponseSchema.parse(data)
    return NextResponse.json(payload)
  }
})

import { customerCreateSchema, customerSchema } from '@/lib/dtos/customer.dto'

export const POST = createRouteHandler({
  errorMessage: 'Failed to create customer',
  requestHandler: async ({ request }) => {
    const body = await request.json()
    const data = await getCustomersService.createCustomer(customerCreateSchema.parse(body))
    const payload = customerSchema.parse(data)
    return NextResponse.json(payload, { status: 201 })
  }
})
