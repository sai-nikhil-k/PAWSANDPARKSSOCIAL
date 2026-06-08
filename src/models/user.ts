export type UserRole = 'Local Walker' | 'Park Regular' | 'Trail Blazer' | 'Community Guide'

export interface User {
  id: string
  username: string
  displayName: string
  avatarUrl: string
  bannerUrl?: string
  bio: string
  tagline: string
  role: UserRole
  walksCompleted: number
  joinedAt: string // ISO date string
  neighborhoodId?: string
}

export interface AuthUser extends User {
  email: string
}
