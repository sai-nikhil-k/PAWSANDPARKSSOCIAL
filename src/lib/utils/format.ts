import { formatDistanceToNow, format, parseISO } from 'date-fns'

/** "2 hours ago", "Yesterday", etc. */
export function timeAgo(isoString: string): string {
  return formatDistanceToNow(parseISO(isoString), { addSuffix: true })
}

/** "Oct 24, 2023" */
export function formatDate(isoString: string): string {
  return format(parseISO(isoString), 'MMM d, yyyy')
}

/** 42.8 → "42.8 km" */
export function formatDistance(km: number): string {
  return `${km.toFixed(1)} km`
}

/** 765 minutes → "12h 45m" */
export function formatTotalTime(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return h > 0 ? `${h}h ${m}m` : `${m}m`
}

/** 45 minutes → "45 min" */
export function formatDuration(minutes: number): string {
  return `${minutes} min`
}

/** seconds-per-km → "13'12\"/km" */
export function formatPace(secondsPerKm: number): string {
  const min = Math.floor(secondsPerKm / 60)
  const sec = secondsPerKm % 60
  return `${min}'${String(sec).padStart(2, '0')}"/km`
}

/** Clamp a value between min and max */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}
