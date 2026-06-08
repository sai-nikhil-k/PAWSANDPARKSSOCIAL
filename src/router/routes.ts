export const ROUTES = {
  ROOT:    '/',
  FEED:    '/feed',
  PARKS:   '/parks',
  WALKS:   '/walks',
  PROFILE: '/profile',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
