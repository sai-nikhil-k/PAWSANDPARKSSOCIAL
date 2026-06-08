import type { Amenity } from '@/models'
import { cn } from '@/lib/utils/cn'

interface AmenityBadgeProps {
  amenity: Amenity
  className?: string
}

export function AmenityBadge({ amenity, className }: AmenityBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        'bg-terra-surface-container text-terra-on-surface-variant',
        'border border-terra-outline-variant/60',
        className,
      )}
    >
      {amenity}
    </span>
  )
}
