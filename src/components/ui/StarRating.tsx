import { useState } from 'react'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

type Size = 'sm' | 'md' | 'lg'

interface StarRatingProps {
  rating: number        // 0–5; decimals supported in display mode, integer expected in interactive
  showValue?: boolean   // only applies to display mode
  size?: Size
  onChange?: (rating: number) => void  // when provided, renders interactive star picker
  className?: string
}

const iconSizes: Record<Size, string> = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-6 w-6',
}

export function StarRating({ rating, showValue = true, size = 'sm', onChange, className }: StarRatingProps) {
  const [hovered, setHovered] = useState(0)
  const iconSize = iconSizes[size]

  if (onChange) {
    return (
      <div
        className={cn('flex gap-1', className)}
        role="radiogroup"
        aria-label="Star rating"
        onMouseLeave={() => setHovered(0)}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rating === n}
            aria-label={`${n} star${n !== 1 ? 's' : ''}`}
            onMouseEnter={() => setHovered(n)}
            onClick={() => onChange(n === rating ? 0 : n)}
            className="focus-ring rounded transition-transform hover:scale-110"
          >
            <Star
              className={cn(
                iconSize,
                'transition-colors',
                (hovered || rating) >= n
                  ? 'fill-terra-tertiary text-terra-tertiary'
                  : 'text-terra-outline-variant',
              )}
            />
          </button>
        ))}
      </div>
    )
  }

  return (
    <span className={cn('inline-flex items-center gap-1', className)}>
      <Star
        className={cn(iconSize, 'fill-terra-tertiary text-terra-tertiary')}
        aria-hidden
      />
      {showValue && (
        <span className="text-xs font-medium text-terra-on-surface-variant">
          {rating.toFixed(1)}
        </span>
      )}
    </span>
  )
}
