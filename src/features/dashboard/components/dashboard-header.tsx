export function DashboardHeader() {
  return (
    <header className='mb-8'>
      <p className='text-xs font-medium uppercase tracking-widest text-max-teal'>
        Overview
      </p>
      <h1 className='mt-1 text-2xl font-semibold tracking-tight sm:text-3xl'>
        Dashboard
      </h1>
      <p className='mt-2 max-w-2xl text-sm text-muted-foreground'>
        Customer health, scores, and recent activity at a glance.
      </p>
    </header>
  )
}
