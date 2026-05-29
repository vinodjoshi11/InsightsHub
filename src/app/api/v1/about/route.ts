import { NextResponse } from 'next/server'
import { aboutResponseSchema } from '@/lib/dtos/about.dto'
import { getAboutData } from '@/lib/services/about.service'
import { createRouteHandler } from '@/lib/utils/route-handler.util'

export const GET = createRouteHandler({
  errorMessage: 'Failed to load about data',
  requestHandler: async () => {
    const data = await getAboutData()
    const payload = aboutResponseSchema.parse(data)
    return NextResponse.json(payload)
  }
})
