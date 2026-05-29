/**
 * Max Group theme —  workforce platform palette.
 * Primary teal #005151 (theme default / nav gradient).
 * Supporting #087c79 (nav background), #13352c (text).
 */
export const maxGroupTheme = {
  teal: '#005151',
  tealLight: '#087c79',
  tealMuted: '#e6f2f0',
  darkGreen: '#13352c',
  mint: '#30c4bb',
  background: '#f4f9f8',
  white: '#ffffff'
} as const

export const themeConfig = {
  brand: 'Max Group',
  defaultTheme: 'light' as const
} as const
