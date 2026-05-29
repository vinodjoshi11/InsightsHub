import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { DashboardStat } from '@/lib/dtos/dashboard.dto'
import { StatSparkline } from './stat-sparkline'

interface StatCardProps {
  stat: DashboardStat
  chartVariant?: 'green' | 'teal'
}

export function StatCard({ stat, chartVariant = 'green' }: StatCardProps) {
  return (
    <Card className='p-4'>
      <div className='flex items-start justify-between gap-3'>
        <p className='text-xs font-medium uppercase tracking-wide text-muted-foreground'>
          {stat.label}
        </p>
        <span
          className={cn(
            'shrink-0 rounded-full px-2 py-0.5 text-xs font-medium',
            stat.trend === 'up'
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-amber-100 text-amber-700'
          )}
        >
          {stat.status}
        </span>
      </div>
      <div className='mt-2 flex items-end justify-between gap-3'>
        <div>
          <p className='text-3xl font-semibold tabular-nums leading-none text-foreground'>
            {stat.value}
          </p>
          <p
            className={cn(
              'mt-1.5 text-sm font-medium tabular-nums',
              stat.trend === 'up' ? 'text-success' : 'text-warning'
            )}
          >
            {stat.change}
          </p>
        </div>
        <StatSparkline data={stat.sparkline} variant={chartVariant} />
      </div>
    </Card>
  )
}
