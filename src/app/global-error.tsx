'use client'

import { useEffect } from 'react'

interface GlobalErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

// Catches errors in the root layout itself
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error('[Global Error]', error)
  }, [error])

  return (
    <html lang='en'>
      <body>
        <div style={{ display: 'flex', minHeight: '100vh', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px', padding: '16px', textAlign: 'center', fontFamily: 'sans-serif' }}>
          <p style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#dc2626' }}>Critical Error</p>
          <h1 style={{ fontSize: '24px', fontWeight: 600 }}>Application failed to load</h1>
          <p style={{ fontSize: '14px', color: '#6b7280', maxWidth: '360px' }}>
            {error.message || 'A critical error occurred. Please refresh the page.'}
          </p>
          <button
            type='button'
            onClick={reset}
            style={{ marginTop: '8px', padding: '8px 16px', background: '#005151', color: '#fff', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 500 }}
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  )
}
