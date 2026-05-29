'use client'

import { useCallback, useState } from 'react'
import { Card } from '@/components/ui/card'
import { PageError } from '@/components/shared/page-state'
import type { AboutResponse } from '@/lib/dtos/about.dto'
import { fetchJson } from '@/lib/client/api-client'
import { API_ENDPOINTS } from '@/constants/app-constants'

interface AboutViewProps {
  initialData: AboutResponse
}

export function AboutView({ initialData }: AboutViewProps) {
  const [data, setData] = useState(initialData)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async () => {
    setError(null)
    try {
      const result = await fetchJson<AboutResponse>(API_ENDPOINTS.v1.about)
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh about page')
    }
  }, [])

  if (error) {
    return <PageError message={error} onRetry={() => void reload()} />
  }

  return (
    <>
      <header className='mb-8 flex flex-wrap items-start justify-between gap-4'>
        <div>
          <p className='text-xs font-medium uppercase tracking-widest text-max-teal'>
            Company
          </p>
          <h1 className='mt-1 text-2xl font-semibold tracking-tight sm:text-3xl'>
            {data.title}
          </h1>
          <p className='mt-2 max-w-2xl text-sm text-muted-foreground'>
            Content from{' '}
            <code className='rounded bg-muted px-1 py-0.5 text-xs'>/api/v1/about</code>
          </p>
        </div>
      </header>

      <div className='grid gap-4 lg:grid-cols-2'>
        <Card title='Mission'>
          <p className='text-sm leading-relaxed text-muted-foreground'>
            {data.mission}
          </p>
        </Card>
        <Card title='About'>
          <p className='text-sm leading-relaxed text-muted-foreground'>
            {data.description}
          </p>
          <p className='mt-4 text-xs text-muted-foreground'>
            Founded {data.founded}
          </p>
        </Card>
      </div>

      <Card title='Team' className='mt-4'>
        <ul className='divide-y divide-border'>
          {data.team.map((member) => (
            <li
              key={member.name}
              className='flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0'
            >
              <span className='text-sm font-medium'>{member.name}</span>
              <span className='text-sm text-muted-foreground'>{member.role}</span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  )
}
