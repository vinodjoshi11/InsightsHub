import { z } from 'zod'

export const aboutTeamMemberSchema = z.object({
  name: z.string(),
  role: z.string()
})

export const aboutResponseSchema = z.object({
  title: z.string(),
  mission: z.string(),
  description: z.string(),
  founded: z.string(),
  team: z.array(aboutTeamMemberSchema)
})

export type AboutResponse = z.infer<typeof aboutResponseSchema>
