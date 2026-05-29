import 'server-only'

import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import type { ZodType } from 'zod'
import { parseQueryParams } from '@/lib/utils/request-parsing.util'

type InferSchema<T extends ZodType | undefined> = T extends ZodType
  ? ReturnType<T['parse']>
  : Record<string, never>

export type RouteHandlerArgs<TQuery extends ZodType | undefined = undefined> = {
  request: NextRequest
  queryParamsDto: InferSchema<TQuery>
}

export function createRouteHandler<TQuery extends ZodType | undefined>(config: {
  queryParamsSchema?: TQuery
  requestHandler: (
    args: RouteHandlerArgs<TQuery>
  ) => Promise<NextResponse> | NextResponse
  errorMessage?: string
}) {
  return async (request: NextRequest): Promise<NextResponse> => {
    try {
      const queryParamsDto = (
        config.queryParamsSchema
          ? parseQueryParams(request, config.queryParamsSchema)
          : {}
      ) as InferSchema<TQuery>

      return await config.requestHandler({ request, queryParamsDto })
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unexpected server error'
      console.error(config.errorMessage ?? 'API route failed', error)
      return NextResponse.json(
        { error: config.errorMessage ?? message },
        { status: 500 }
      )
    }
  }
}
