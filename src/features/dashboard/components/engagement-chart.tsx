import { Card } from '@/components/ui/card'

interface EngagementChartProps {
  values: number[]
}

export function EngagementChart({ values }: EngagementChartProps) {
  return (
    <Card title='Engagement trend' aria-label='Overview chart'>
      <p className='mb-3 text-xs text-muted-foreground'>Last 7 weeks</p>
      <div className='flex h-44 items-end justify-between gap-2 px-1'>
        {values.map((value, index) => (
          <div
            key={`week-${index}`}
            className='flex-1 max-w-12 rounded-t-md bg-gradient-to-t from-max-teal-light/60 to-max-teal'
            style={{ height: `${value}%` }}
            role='presentation'
          />
        ))}
      </div>
    </Card>
  )
}
