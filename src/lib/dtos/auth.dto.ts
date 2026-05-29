import { z } from 'zod'

export const loginRequestSchema = z.object({
  email: z.string().email('Invalid email address').min(1, 'Email is required'),
  password: z.string().min(1, 'Password is required')
})

export const loginResponseSchema = z.object({
  token: z.string(),
  displayName: z.string(),
  userId: z.string()
})

export type LoginRequest = z.infer<typeof loginRequestSchema>
export type LoginResponse = z.infer<typeof loginResponseSchema>
