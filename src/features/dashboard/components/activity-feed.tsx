import { Card } from '@/components/ui/card'
import type { ActivityItem } from '@/lib/dtos/dashboard.dto'

interface ActivityFeedProps {
  items: ActivityItem[]
}

export function ActivityFeed({ items }: ActivityFeedProps) {
  return (
    <Card title='Recent activity' aria-label='Recent activity'>
      <ul className='divide-y divide-border'>
        {items.map((item) => (
          <li
            key={`${item.customer}-${item.time}`}
            className='flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0'
          >
            <div>
              <p className='text-sm font-medium'>{item.customer}</p>
              <p className='mt-0.5 text-sm text-muted-foreground'>
                {item.action}
              </p>
            </div>
            <time className='shrink-0 text-xs text-muted-foreground'>
              {item.time}
            </time>
          </li>
        ))}
      </ul>
    </Card>
  )
}
