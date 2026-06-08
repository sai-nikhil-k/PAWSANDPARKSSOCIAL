import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { dogsApi, usersApi } from '@/lib/api'
import type { Dog } from '@/models'

export const profileKeys = {
  dogs: (userId: string) => ['profile', 'dogs', userId] as const,
  user: (userId: string) => ['users', userId] as const,
}

export function useMyDogs(userId: string) {
  return useQuery({
    queryKey: profileKeys.dogs(userId),
    queryFn: () => dogsApi.getDogsByOwner(userId),
    enabled: !!userId,
  })
}

export function useAddDog(userId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Omit<Dog, 'id'>) => dogsApi.addDog(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: profileKeys.dogs(userId) })
    },
  })
}

export function useUser(userId: string) {
  return useQuery({
    queryKey: profileKeys.user(userId),
    queryFn: () => usersApi.getUser(userId),
    enabled: !!userId,
  })
}
