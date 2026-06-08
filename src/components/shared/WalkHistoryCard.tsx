import type { Walk } from '@/models'
import { AppImage, Card } from '@/components/ui'
import { PLACEHOLDER_ROUTE_MAP } from '@/lib/constants/placeholders'
import { formatDate, formatDistance, formatDuration, formatPace } from '@/lib/utils/format'
import { Clock, Route, Gauge } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface WalkHistoryCardProps {
  walk: Walk
  className?: string
}

export function WalkHistoryCard({ walk, className }: WalkHistoryCardProps) {
  return (
    <Card noPadding className={cn('overflow-hidden flex flex-col sm:flex-row', className)}>
      {/* Route map thumbnail */}
      <div className="sm:w-40 shrink-0">
        <AppImage
          src={walk.routeMapImageUrl}
          alt={`Route map for ${walk.name}`}
          fallbackSrc={PLACEHOLDER_ROUTE_MAP}
          className="w-full h-36 sm:h-full object-cover"
        />
      </div>

      {/* Walk details */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div>
          <p className="font-semibold text-terra-on-surface">{walk.name}</p>
          <p className="text-xs text-terra-on-surface-variant mt-0.5">
            {formatDate(walk.date)} · {walk.startTime}
          </p>
        </div>

        <div className="flex flex-wrap gap-4 mt-1">
          <Stat icon={<Route className="h-3.5 w-3.5" />} value={formatDistance(walk.distanceKm)} />
          <Stat icon={<Clock className="h-3.5 w-3.5" />} value={formatDuration(walk.durationMinutes)} />
          {walk.paceSecondsPerKm > 0 && (
            <Stat icon={<Gauge className="h-3.5 w-3.5" />} value={formatPace(walk.paceSecondsPerKm)} />
          )}
        </div>
      </div>
    </Card>
  )
}

function Stat({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <span className="flex items-center gap-1 text-sm text-terra-on-surface-variant">
      {icon}
      <span className="font-medium text-terra-on-surface">{value}</span>
    </span>
  )
}
