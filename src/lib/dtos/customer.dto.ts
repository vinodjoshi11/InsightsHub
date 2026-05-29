import { z } from 'zod'

export const customerSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  company: z.string(),
  status: z.enum(['active', 'inactive', 'at-risk']), // single select
  healthScore: z.number().min(0).max(100),
  joinedAt: z.string(),
  // New properties for UI features
  contactMethod: z.enum(['email', 'phone', 'slack']).optional(), // radio button
  interests: z.array(z.string()).optional(), // multiselect
  region: z.string().optional(), // searchable dropdown
  notes: z.string().optional(), // text editor/textarea
  marketingOptIn: z.boolean().optional() // checkbox
})

export const customerCreateSchema = customerSchema.omit({ id: true, joinedAt: true })

export const customerListQuerySchema = z.object({
  search: z.string().optional(),
  status: z.enum(['active', 'inactive', 'at-risk', 'all']).optional().default('all'),
  page: z.coerce.number().min(1).optional().default(1),
  pageSize: z.coerce.number().min(1).max(100).optional().default(20),
  sortField: z.enum(['name', 'company', 'email', 'status', 'healthScore', 'joinedAt']).optional(),
  sortDirection: z.enum(['asc', 'desc']).optional().default('asc')
})

export const customerListResponseSchema = z.object({
  items: z.array(customerSchema),
  total: z.number(),
  page: z.number(),
  pageSize: z.number(),
  totalPages: z.number()
})

export type Customer = z.infer<typeof customerSchema>
export type CustomerCreate = z.infer<typeof customerCreateSchema>
export type CustomerListQuery = z.infer<typeof customerListQuerySchema>
export type CustomerListResponse = z.infer<typeof customerListResponseSchema>
