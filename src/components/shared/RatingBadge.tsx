import { Star } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface RatingBadgeProps {
  rating: number
  className?: string
}

/** Compact rating pill used in post cards and park cards. */
export function RatingBadge({ rating, className }: RatingBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold',
        'bg-terra-tertiary-fixed text-terra-on-tertiary-container',
        className,
      )}
    >
      <Star className="h-3 w-3 fill-terra-tertiary text-terra-tertiary" aria-hidden />
      {rating.toFixed(1)}
    </span>
  )
}
