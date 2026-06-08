import { MapPin } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface LocationChipProps {
  parkName: string
  onClick?: () => void
  className?: string
}

/** Inline park-name chip with pin icon used inside post cards. */
export function LocationChip({ parkName, onClick, className }: LocationChipProps) {
  const Tag = onClick ? 'button' : 'span'

  return (
    <Tag
      onClick={onClick}
      type={onClick ? 'button' : undefined}
      className={cn(
        'inline-flex items-center gap-1 text-xs text-terra-primary font-medium',
        onClick && 'hover:underline focus-ring rounded',
        className,
      )}
    >
      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
      {parkName}
    </Tag>
  )
}
