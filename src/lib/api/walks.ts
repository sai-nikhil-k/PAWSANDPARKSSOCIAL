import type { Walk, WalkStats, StartWalkPayload } from '@/models'
import { MOCK_WALKS, MOCK_WALK_STATS } from '@/lib/mock-data'
import { mockFetch } from './client'

let walks = [...MOCK_WALKS]

export const walksApi = {
  /** Walk history for the current user. */
  getWalks(userId: string): Promise<Walk[]> {
    return mockFetch(walks.filter((w) => w.userId === userId))
  },

  /** Aggregate stats for the current user. */
  getStats(_userId: string): Promise<WalkStats> {
    return mockFetch(MOCK_WALK_STATS)
  },

  /** Log a new walk. */
  async startWalk(payload: StartWalkPayload, userId: string): Promise<Walk> {
    const newWalk: Walk = {
      id: `walk-${Date.now()}`,
      userId,
      name: payload.name,
      date: new Date().toISOString(),
      startTime: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      distanceKm: 0,
      durationMinutes: 0,
      paceSecondsPerKm: 0,
      routeMapImageUrl: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80',
      parkId: payload.parkId,
      dogIds: payload.dogIds,
    }
    await mockFetch(null, 500)
    walks = [newWalk, ...walks]
    return newWalk
  },
}
