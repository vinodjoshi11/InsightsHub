export const defaultAuthCredentials = {
  // NEXT_PUBLIC_ prefix makes these available in the browser for form prefill
  authLoginId: process.env.AUTH_LOGIN_ID ?? 'vinod@maxgroup.com',
  authLoginPass: process.env.AUTH_LOGIN_PASS ?? 'maxgroup@1234',
  authDisplayName: process.env.AUTH_DISPLAY_NAME ?? 'Vinod Kumar',
  authSecretToken: process.env.AUTH_SECRET_TOKEN ?? 'mg-secret-token-dev-2024'
} as const
