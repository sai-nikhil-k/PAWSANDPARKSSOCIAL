import type { Dog } from '@/models'
import { MOCK_DOGS } from '@/lib/mock-data'
import { mockFetch } from './client'

let dogs = [...MOCK_DOGS]

export const dogsApi = {
  /** Dogs owned by a specific user. */
  getDogsByOwner(userId: string): Promise<Dog[]> {
    return mockFetch(dogs.filter((d) => d.ownerId === userId))
  },

  /** Add a dog to the current user's profile. */
  async addDog(dog: Omit<Dog, 'id'>): Promise<Dog> {
    const newDog: Dog = { ...dog, id: `dog-${Date.now()}` }
    await mockFetch(null, 500)
    dogs = [...dogs, newDog]
    return newDog
  },
}
