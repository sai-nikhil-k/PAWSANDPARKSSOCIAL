import type { User, AuthUser } from '@/models'
import { MOCK_AUTH_USER, MOCK_USERS } from '@/lib/mock-data'
import { mockFetch } from './client'

export const usersApi = {
  /** Returns the currently authenticated user. */
  getMe(): Promise<AuthUser> {
    return mockFetch(MOCK_AUTH_USER)
  },

  /** Returns any user by ID. */
  getUser(userId: string): Promise<User | undefined> {
    const user = MOCK_USERS.find((u) => u.id === userId)
    return mockFetch(user)
  },
}
