import { z } from 'zod'

export const customerSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  company: z.string(),
  status: z.enum(['active', 'inactive', 'at-risk']),
  healthScore: z.number().min(0).max(100),
  joinedAt: z.string()
})

export const customerListQuerySchema = z.object({
  search: z.string().optional(),
  status: z.enum(['active', 'inactive', 'at-risk', 'all']).optional().default('all'),
  page: z.coerce.number().min(1).optional().default(1),
  pageSize: z.coerce.number().min(1).max(100).optional().default(20)
})

export const customerListResponseSchema = z.object({
  items: z.array(customerSchema),
  total: z.number(),
  page: z.number(),
  pageSize: z.number(),
  totalPages: z.number()
})

export type Customer = z.infer<typeof customerSchema>
export type CustomerListQuery = z.infer<typeof customerListQuerySchema>
export type CustomerListResponse = z.infer<typeof customerListResponseSchema>
