import { Card } from '@/components/ui'
import { Skeleton } from '@/components/ui/Skeleton'

/** Loading placeholder that mirrors ParkListingCard's layout. */
export function ParkListingCardSkeleton() {
  return (
    <Card noPadding className="overflow-hidden flex flex-col sm:flex-row" aria-label="Loading park">
      {/* Image block */}
      <Skeleton className="sm:w-48 shrink-0 h-44 sm:h-auto rounded-none rounded-tl-terra rounded-bl-terra" />

      {/* Content */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        {/* Title + badge row */}
        <div className="flex items-start justify-between gap-2">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>

        {/* Rating + distance */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-14 rounded-full" />
          <Skeleton className="h-3 w-24" />
        </div>

        {/* Amenity tags */}
        <div className="flex flex-wrap gap-1.5">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-5 w-28 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>

        {/* Map link */}
        <Skeleton className="h-4 w-24 mt-auto" />
      </div>
    </Card>
  )
}
