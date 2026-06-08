import type { Walk, WalkStats } from '@/models'

export const MOCK_WALKS: Walk[] = [
  {
    id: 'walk-001',
    userId: 'user-001',
    name: 'Riverside Morning Stroll',
    date: '2023-10-24T00:00:00.000Z',
    startTime: '08:30 AM',
    distanceKm: 3.4,
    durationMinutes: 45,
    paceSecondsPerKm: 792,  // 13'12"/km
    routeMapImageUrl: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80',
    parkId: 'park-004',
    parkName: 'Riverside Greenway',
    dogIds: ['dog-001'],
  },
  {
    id: 'walk-002',
    userId: 'user-001',
    name: 'Sunset Trail Run',
    date: '2023-10-22T00:00:00.000Z',
    startTime: '05:45 PM',
    distanceKm: 5.1,
    durationMinutes: 32,
    paceSecondsPerKm: 376,  // 6'16"/km
    routeMapImageUrl: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&q=80',
    parkId: 'park-002',
    parkName: 'Creek Bend Nature Reserve',
    dogIds: ['dog-001', 'dog-002'],
  },
  {
    id: 'walk-003',
    userId: 'user-001',
    name: 'Quick Neighbourhood Loop',
    date: '2023-10-21T00:00:00.000Z',
    startTime: '12:15 PM',
    distanceKm: 1.2,
    durationMinutes: 18,
    paceSecondsPerKm: 900,  // 15'00"/km
    routeMapImageUrl: 'https://images.unsplash.com/photo-1415226946000-be2cf08a4e4a?w=600&q=80',
    dogIds: ['dog-002'],
  },
]

export const MOCK_WALK_STATS: WalkStats = {
  totalDistanceKm: 42.8,
  totalTimeMinutes: 765,  // 12h 45m
  walksThisWeek: 8,
}
