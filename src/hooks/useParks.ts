import { useQuery } from '@tanstack/react-query'
import { parksApi } from '@/lib/api'

export const parkKeys = {
  all:    ['parks'] as const,
  list:   (query?: string) => ['parks', 'list', query ?? ''] as const,
  detail: (id: string) => ['parks', 'detail', id] as const,
}

export function useParks(query?: string) {
  return useQuery({
    queryKey: parkKeys.list(query),
    queryFn: () => parksApi.getParks(query),
  })
}

export function usePark(parkId: string) {
  return useQuery({
    queryKey: parkKeys.detail(parkId),
    queryFn: () => parksApi.getPark(parkId),
    enabled: !!parkId,
  })
}
