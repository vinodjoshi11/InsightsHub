'use client'

import { AUTH_EVENTS, COOKIE_KEYS, STORAGE_KEYS } from '@/constants/app-constants'
import { setTokenProvider } from '@/lib/client/api-client'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react'

const STORAGE_KEY = STORAGE_KEYS.auth
const COOKIE_KEY = COOKIE_KEYS.authSession
const AUTH_EVENT = AUTH_EVENTS.change

// ─── Types ────────────────────────────────────────────────────────────────────

export type AuthState = {
  authLoginId: string
  token: string | null
  isAuthenticated: boolean
}

export type AuthContextValue = AuthState & {
  login: (userId: string, token: string) => void
  logout: () => void
}

// ─── Cookie ───────────────────────────────────────────────────────────────────
// Stores the secret token — read by middleware on every server request

function writeCookie(token: string) {
  document.cookie = `${COOKIE_KEY}=${encodeURIComponent(token)}; path=/; SameSite=Strict`
}

function clearCookie() {
  document.cookie = `${COOKIE_KEY}=; path=/; max-age=0; SameSite=Strict`
}

// ─── SessionStorage ───────────────────────────────────────────────────────────
// Stores full auth data for client-side use (token for API calls, userId for display)

function readStorage(): AuthState {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return { authLoginId: '', token: null, isAuthenticated: false }
    const parsed = JSON.parse(raw) as { authLoginId?: string; token?: string }
    const authLoginId = parsed.authLoginId ?? ''
    return {
      authLoginId,
      token: parsed.token ?? null,
      isAuthenticated: Boolean(authLoginId)
    }
  } catch {
    return { authLoginId: '', token: null, isAuthenticated: false }
  }
}

function writeStorage(userId: string, token: string) {
  window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ authLoginId: userId, token }))
  writeCookie(token)
  window.dispatchEvent(new Event(AUTH_EVENT))
}

function clearStorage() {
  window.sessionStorage.removeItem(STORAGE_KEY)
  clearCookie()
  window.dispatchEvent(new Event(AUTH_EVENT))
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    authLoginId: '',
    token: null,
    isAuthenticated: false
  })

  // Hydrate from sessionStorage on mount, keep in sync across tabs/events
  useEffect(() => {
    const sync = () => setState(readStorage())
    sync()
    window.addEventListener(AUTH_EVENT, sync)
    return () => window.removeEventListener(AUTH_EVENT, sync)
  }, [])

  const login = useCallback((userId: string, token: string) => {
    writeStorage(userId, token)
  }, [])

  const logout = useCallback(() => {
    clearStorage()
    // Hard navigate to login — middleware will enforce on next request
    window.location.href = '/login'
  }, [])

  // Keep API client token in sync
  setTokenProvider(() => state.token)

  const value = useMemo<AuthContextValue>(
    () => ({ ...state, login, logout }),
    [state, login, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
