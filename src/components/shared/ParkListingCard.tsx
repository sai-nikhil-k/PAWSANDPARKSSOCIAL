import { MapPin, ExternalLink } from 'lucide-react'
import type { Park } from '@/models'
import { AppImage, Card, Badge } from '@/components/ui'
import { PLACEHOLDER_PARK } from '@/lib/constants/placeholders'
import { RatingBadge } from './RatingBadge'
import { AmenityBadge } from './AmenityBadge'

interface ParkListingCardProps {
  park: Park
  onClick?: (parkId: string) => void
}

export function ParkListingCard({ park, onClick }: ParkListingCardProps) {
  return (
    <Card noPadding className="overflow-hidden flex flex-col sm:flex-row">
      {/* Image */}
      <div className="sm:w-48 shrink-0">
        <AppImage
          src={park.imageUrl}
          alt={park.name}
          fallbackSrc={PLACEHOLDER_PARK}
          className="w-full h-44 sm:h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-5 flex-1 min-w-0">
        {/* Title row */}
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => onClick?.(park.id)}
            className="text-base font-semibold font-headline text-terra-on-surface text-left hover:text-terra-primary transition-colors focus-ring rounded"
          >
            {park.name}
          </button>
          <Badge variant="tertiary" className="shrink-0">
            {park.categoryBadge}
          </Badge>
        </div>

        {/* Rating + review count */}
        <div className="flex items-center gap-2">
          <RatingBadge rating={park.rating} />
          <span className="text-xs text-terra-on-surface-variant">
            {park.reviewCount} reviews
          </span>
          {park.distanceKm !== undefined && (
            <>
              <span className="text-terra-outline-variant">·</span>
              <span className="text-xs text-terra-on-surface-variant">
                {park.distanceKm.toFixed(1)} km away
              </span>
            </>
          )}
        </div>

        {/* Amenity tags */}
        <div className="flex flex-wrap gap-1.5">
          {park.amenities.slice(0, 4).map((a) => (
            <AmenityBadge key={a} amenity={a} />
          ))}
          {park.amenities.length > 4 && (
            <span className="text-xs text-terra-on-surface-variant self-center">
              +{park.amenities.length - 4} more
            </span>
          )}
        </div>

        {/* Map link */}
        <a
          href={park.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-terra-primary hover:underline focus-ring rounded mt-auto"
        >
          <MapPin className="h-3.5 w-3.5" />
          View on Map
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </Card>
  )
}
