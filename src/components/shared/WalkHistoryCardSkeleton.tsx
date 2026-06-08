import { Card } from '@/components/ui'
import { Skeleton } from '@/components/ui/Skeleton'

/** Loading placeholder that mirrors WalkHistoryCard's layout. */
export function WalkHistoryCardSkeleton() {
  return (
    <Card noPadding className="overflow-hidden flex flex-col sm:flex-row" aria-label="Loading walk">
      {/* Route map thumbnail */}
      <Skeleton className="sm:w-40 shrink-0 h-36 sm:h-auto rounded-none rounded-tl-terra rounded-bl-terra" />

      {/* Walk details */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="space-y-2">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-3 w-36" />
        </div>
        <div className="flex gap-6">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-14" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>
    </Card>
  )
}
