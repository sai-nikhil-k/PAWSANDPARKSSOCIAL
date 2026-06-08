import { Card } from '@/components/ui'
import { Skeleton } from '@/components/ui/Skeleton'

/** Loading placeholder that mirrors PostCard's layout. */
export function PostCardSkeleton() {
  return (
    <Card noPadding className="p-5 space-y-4" aria-label="Loading post">
      {/* Author row */}
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-full shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-48" />
        </div>
      </div>

      {/* Body text lines */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/6" />
      </div>

      {/* Media placeholder */}
      <Skeleton className="h-52 w-full" />

      {/* Engagement row */}
      <div className="flex items-center gap-6">
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-8" />
      </div>
    </Card>
  )
}
