import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { walksApi } from '@/lib/api'
import type { StartWalkPayload } from '@/models'

export const walkKeys = {
  all:   ['walks'] as const,
  list:  (userId: string) => ['walks', 'list', userId] as const,
  stats: (userId: string) => ['walks', 'stats', userId] as const,
}

export function useWalks(userId: string) {
  return useQuery({
    queryKey: walkKeys.list(userId),
    queryFn: () => walksApi.getWalks(userId),
    enabled: !!userId,
  })
}

export function useWalkStats(userId: string) {
  return useQuery({
    queryKey: walkKeys.stats(userId),
    queryFn: () => walksApi.getStats(userId),
    enabled: !!userId,
  })
}

export function useStartWalk(userId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: StartWalkPayload) => walksApi.startWalk(payload, userId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: walkKeys.list(userId) })
      qc.invalidateQueries({ queryKey: walkKeys.stats(userId) })
    },
  })
}
