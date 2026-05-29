import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // ─── Runtime env passthrough ─────────────────────────────────────────────
  env: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL
  },

  // ─── TypeScript ──────────────────────────────────────────────────────────
  typescript: {
    ignoreBuildErrors: false
  },

  // ─── Images ──────────────────────────────────────────────────────────────
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384]
  },

  // ─── Package import optimizations ────────────────────────────────────────
  experimental: {
    optimizePackageImports: ['@radix-ui/react-*', 'lucide-react']
  },

  // ─── Headers ─────────────────────────────────────────────────────────────
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
        ]
      },
      {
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
      { source: '/', destination: '/dashboard', permanent: false }
    ]
  }
}

export default nextConfig
