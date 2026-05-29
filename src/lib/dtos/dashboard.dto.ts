import { z } from 'zod'

export const dashboardStatSchema = z.object({
  label: z.string(),
  value: z.string(),
  change: z.string(),
  status: z.string(),
  trend: z.enum(['up', 'down']),
  sparkline: z.array(z.number()).min(2)
})

export const activityItemSchema = z.object({
  customer: z.string(),
  action: z.string(),
  time: z.string()
})

export const dashboardResponseSchema = z.object({
  stats: z.array(dashboardStatSchema),
  engagementTrend: z.array(z.number()),
  recentActivity: z.array(activityItemSchema)
})

export type DashboardStat = z.infer<typeof dashboardStatSchema>
export type ActivityItem = z.infer<typeof activityItemSchema>
export type DashboardResponse = z.infer<typeof dashboardResponseSchema>
