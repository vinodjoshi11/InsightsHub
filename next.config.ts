import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // ─── Runtime env passthrough ─────────────────────────────────────────────
  // NEXT_PUBLIC_* vars are inlined at build time automatically.
  // Listing them here also makes them available via process.env at runtime.
  env: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL
  },

  // ─── TypeScript ──────────────────────────────────────────────────────────
  typescript: {
    // Surface type errors during `next build`
    ignoreBuildErrors: false
  },

  // ─── Images ──────────────────────────────────────────────────────────────
  images: {
    formats: ['image/avif', 'image/webp']
  },

  // ─── Headers ─────────────────────────────────────────────────────────────
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          }
        ]
      },
      {
        // Cache static assets aggressively — Next.js content-hashes these filenames
        source: '/_next/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }
        ]
      }
    ]
  },

  // ─── Redirects ───────────────────────────────────────────────────────────
  async redirects() {
    return [
      {
        source: '/',
        destination: '/dashboard',
        permanent: false
      }
    ]
  }
}

export default nextConfig
