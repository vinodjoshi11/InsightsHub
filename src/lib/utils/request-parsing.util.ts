import type { z, ZodType } from 'zod'

export function parseQueryParams<TSchema extends ZodType>(
  request: Request,
  schema: TSchema
): z.infer<TSchema> {
  const url = new URL(request.url)
  const raw: Record<string, string> = {}
  url.searchParams.forEach((value, key) => {
    raw[key] = value
  })
  return schema.parse(raw)
}
