import type { DashboardStat } from '@/lib/dtos/dashboard.dto'
import { StatCard } from './stat-card'

interface StatsGridProps {
  stats: DashboardStat[]
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <section aria-label='Key metrics' className='mb-6'>
      <div className='mb-4 flex items-center justify-between gap-4'>
        <h2 className='text-lg font-semibold text-foreground'>Key Metrics</h2>
        <span className='text-sm font-medium text-max-teal'>View details →</span>
      </div>
      <div className='grid gap-4 sm:grid-cols-4'>
        {stats.map((stat, index) => (
          <StatCard
            key={stat.label}
            stat={stat}
            chartVariant={index % 2 === 0 ? 'green' : 'teal'}
          />
        ))}
      </div>
    </section>
  )
}
