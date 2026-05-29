// ─── App ─────────────────────────────────────────────────────────────────────
export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME ?? 'Max Group'
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3002'
export const APP_DESCRIPTION = 'Max Group customer insights dashboard'

// ─── Storage ─────────────────────────────────────────────────────────────────
export const STORAGE_KEYS = {
  auth: 'max-group-auth'
} as const

// ─── Cookies ─────────────────────────────────────────────────────────────────
export const COOKIE_KEYS = {
  authSession: 'mg-auth-session'
} as const

// ─── Auth events ─────────────────────────────────────────────────────────────
export const AUTH_EVENTS = {
  change: 'max-group-auth-change'
} as const

// ─── Routes ──────────────────────────────────────────────────────────────────
export const ROUTES = {
  home: '/',
  dashboard: '/dashboard',
  aboutUs: '/about-us',
  customers: '/customers',
  login: '/login'
} as const

export const ROUTE_LABELS: Record<string, string> = {
  dashboard: 'Dashboard',
  'about-us': 'About Us',
  customers: 'Customers'
}

// ─── API endpoints ───────────────────────────────────────────────────────────
export const API_ENDPOINTS = {
  v1: {
    health: '/api/v1/health',
    dashboard: '/api/v1/dashboard',
    about: '/api/v1/about',
    customers: '/api/v1/customers',
    auth: {
      login: '/api/v1/auth/login'
    }
  }
} as const

// ─── Navigation ──────────────────────────────────────────────────────────────
export const NAV_ICON_KEYS = ['dashboard', 'about', 'customers'] as const
export type NavIconKey = (typeof NAV_ICON_KEYS)[number]

export type NavItemConfig = {
  id: string
  label: string
  path: string
  icon: NavIconKey
}

export const NAV_ITEMS: NavItemConfig[] = [
  { id: 'dashboard', label: 'Dashboard', path: ROUTES.dashboard, icon: 'dashboard' },
  { id: 'customers', label: 'Customers', path: ROUTES.customers, icon: 'customers' },
  { id: 'about-us', label: 'About Us', path: ROUTES.aboutUs, icon: 'about' }
]

// ─── Fetch ───────────────────────────────────────────────────────────────────
export const FETCH_TIMEOUT_MS = Number(process.env.API_TIMEOUT_MS ?? 15_000)
