export interface Walk {
  id: string
  userId: string
  name: string
  date: string           // ISO date string
  startTime: string      // "HH:MM AM/PM" display string
  distanceKm: number
  durationMinutes: number
  paceSecondsPerKm: number
  routeMapImageUrl: string
  parkId?: string
  parkName?: string
  dogIds: string[]
}

export interface WalkStats {
  totalDistanceKm: number
  totalTimeMinutes: number
  walksThisWeek: number
}

export interface StartWalkPayload {
  name: string
  dogIds: string[]
  parkId?: string
}
