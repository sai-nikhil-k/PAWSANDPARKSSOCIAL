import type { Park } from '@/models'
import { MOCK_PARKS } from '@/lib/mock-data'
import { mockFetch } from './client'

export const parksApi = {
  /** All parks, optionally filtered by search query. */
  getParks(query?: string): Promise<Park[]> {
    const results = query
      ? MOCK_PARKS.filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.amenities.some((a) => a.toLowerCase().includes(query.toLowerCase())),
        )
      : MOCK_PARKS
    return mockFetch(results)
  },

  /** Single park by ID. */
  getPark(parkId: string): Promise<Park | undefined> {
    return mockFetch(MOCK_PARKS.find((p) => p.id === parkId))
  },
}
