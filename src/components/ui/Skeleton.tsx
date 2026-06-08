import { cn } from '@/lib/utils/cn'

interface SkeletonProps {
  className?: string
}

/** Shimmer placeholder for loading states. Compose to match the shape of real content. */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-terra bg-terra-surface-container-high',
        className,
      )}
    />
  )
}
