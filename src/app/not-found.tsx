import Link from 'next/link'

export default function NotFound() {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-center'>
      <p className='text-xs font-medium uppercase tracking-widest text-max-teal'>404</p>
      <h1 className='text-3xl font-semibold tracking-tight text-foreground'>Page not found</h1>
      <p className='max-w-sm text-sm text-muted-foreground'>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        href='/dashboard'
        className='mt-2 rounded-lg bg-max-teal px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90'
      >
        Back to Dashboard
      </Link>
    </div>
  )
}
