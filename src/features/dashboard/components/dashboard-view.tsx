'use client'

import { ActivityFeed } from '@/features/dashboard/components/activity-feed'
import { DashboardHeader } from '@/features/dashboard/components/dashboard-header'
import { EngagementChart } from '@/features/dashboard/components/engagement-chart'
import { StatsGrid } from '@/features/dashboard/components/stats-grid'
import { PageError } from '@/components/shared/page-state'
import { PageSkeleton } from '@/components/shared/skeleton'
import { useDashboard } from '@/hooks/use-dashboard'

export function DashboardView() {
  const { data, loading, error, refetch } = useDashboard()

  if (loading) return <PageSkeleton />
  if (error) return <PageError message={error} onRetry={refetch} />
  if (!data) return null

  return (
    <>
      <DashboardHeader />
      <StatsGrid stats={data.stats} />
      <div className='grid gap-4 lg:grid-cols-[1.2fr_1fr]'>
        <EngagementChart values={data.engagementTrend} />
        <ActivityFeed items={data.recentActivity} />
      </div>
    </>
  )
}
