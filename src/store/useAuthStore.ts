import { create } from 'zustand'
import type { AuthUser } from '@/models'
import { MOCK_AUTH_USER } from '@/lib/mock-data'

interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  setUser: (user: AuthUser | null) => void
}

/**
 * Auth store — holds the currently signed-in user.
 * Pre-seeded with the mock user so all screens work immediately.
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: MOCK_AUTH_USER,
  isAuthenticated: true,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
}))
