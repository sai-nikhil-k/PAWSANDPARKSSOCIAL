import { useMemo, useState } from 'react'
import { AlertTriangle, ExternalLink, MapPin, Search as SearchIcon, SlidersHorizontal, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { useParks } from '@/hooks/useParks'
import { AmenityBadge, ParkListingCardSkeleton, RatingBadge } from '@/components/shared'
import { AppImage, Badge, Button, Card, Chip, SearchBar } from '@/components/ui'
import { PLACEHOLDER_PARK } from '@/lib/constants/placeholders'
import { cn } from '@/lib/utils/cn'
import type { Amenity, CategoryBadge, Park } from '@/models'

const CATEGORY_FILTERS: CategoryBadge[] = [
  'Top Rated', 'Dog Friendly', 'Off-Leash', 'Hidden Gem', 'Family Favourite', 'Newly Added',
]

const AMENITY_FILTERS: Amenity[] = [
  'Off-Leash Zone', 'Fenced Area', 'Water Stations', 'Parking',
  'Shade', 'Agility Course', 'Picnic Tables', 'Restrooms', 'Lighting', 'Waste Bags',
]

const SKELETON_COUNT = 3

// ── Hero card ───────────────────────────────────────────────────────
// Full-width featured card for the top park. Image fills the card with
// a gradient overlay; park info is anchored to the bottom of the image.

function ParkHeroCard({ park }: { park: Park }) {
  return (
    <div className="relative overflow-hidden rounded-terra h-56 sm:h-72">
      <AppImage
        src={park.imageUrl}
        alt={park.name}
        fallbackSrc={PLACEHOLDER_PARK}
        loading="eager"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

      <div className="absolute top-3 right-3">
        <Badge variant="tertiary">{park.categoryBadge}</Badge>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h2 className="font-headline text-xl font-bold text-white leading-tight">{park.name}</h2>
        <div className="flex items-center gap-2 mt-1">
          <RatingBadge rating={park.rating} />
          <span className="text-xs text-white/80">{park.reviewCount} reviews</span>
          {park.distanceKm !== undefined && (
            <>
              <span className="text-white/50">·</span>
              <span className="text-xs text-white/80">{park.distanceKm.toFixed(1)} km</span>
            </>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {park.amenities.slice(0, 3).map((a) => (
            <AmenityBadge key={a} amenity={a} />
          ))}
        </div>
        <a
          href={park.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-white/90 hover:text-white mt-2 focus-ring rounded"
        >
          <MapPin className="h-3.5 w-3.5" />
          View on Map
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  )
}

// ── Grid card ───────────────────────────────────────────────────────
// Compact card for the grid below the hero. Shows image + name + rating.

function ParkGridCard({ park }: { park: Park }) {
  return (
    <Card noPadding className="overflow-hidden flex flex-col">
      <div className="relative">
        <AppImage
          src={park.imageUrl}
          alt={park.name}
          fallbackSrc={PLACEHOLDER_PARK}
          className="w-full aspect-[4/3] object-cover"
        />
        <div className="absolute top-2 right-2">
          <Badge variant="tertiary" className="text-[10px] px-1.5 py-0.5 leading-none">
            {park.categoryBadge}
          </Badge>
        </div>
      </div>
      <div className="p-3 flex flex-col gap-1.5">
        <p className="text-sm font-semibold font-headline text-terra-on-surface leading-tight line-clamp-2">
          {park.name}
        </p>
        <div className="flex items-center gap-1.5 flex-wrap">
          <RatingBadge rating={park.rating} />
          {park.distanceKm !== undefined && (
            <span className="text-xs text-terra-on-surface-variant">
              {park.distanceKm.toFixed(1)} km
            </span>
          )}
        </div>
      </div>
    </Card>
  )
}

// ── Filters sheet ───────────────────────────────────────────────────
// Bottom sheet on mobile, centered dialog on desktop.

interface FiltersSheetProps {
  selectedCategory: CategoryBadge | ''
  setSelectedCategory: (c: CategoryBadge | '') => void
  selectedAmenities: Amenity[]
  toggleAmenity: (a: Amenity) => void
  clearAllFilters: () => void
  onClose: () => void
}

function FiltersSheet({
  selectedCategory, setSelectedCategory,
  selectedAmenities, toggleAmenity,
  clearAllFilters, onClose,
}: FiltersSheetProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-terra-inverse-surface/40 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filter parks"
        className="w-full sm:max-w-md bg-terra-surface-container-lowest rounded-t-[20px] sm:rounded-terra shadow-terra-md max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-terra-outline-variant/30 shrink-0">
          <h2 className="font-headline text-base font-semibold text-terra-on-surface">Filters</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="rounded-terra p-1.5 text-terra-on-surface-variant hover:bg-terra-surface-container transition-colors focus-ring"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          <div>
            <p className="text-xs font-medium text-terra-on-surface-variant uppercase tracking-wide mb-3">
              Category
            </p>
            <div className="flex flex-wrap gap-2">
              <Chip label="All" selected={!selectedCategory} onClick={() => setSelectedCategory('')} />
              {CATEGORY_FILTERS.map((cat) => (
                <Chip
                  key={cat}
                  label={cat}
                  selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(selectedCategory === cat ? '' : cat)}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-terra-on-surface-variant uppercase tracking-wide mb-3">
              Amenities
            </p>
            <div className="flex flex-wrap gap-2">
              {AMENITY_FILTERS.map((amenity) => (
                <Chip
                  key={amenity}
                  label={amenity}
                  selected={selectedAmenities.includes(amenity)}
                  onClick={() => toggleAmenity(amenity)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-terra-outline-variant/30 shrink-0">
          <Button variant="ghost" onClick={clearAllFilters}>Clear all</Button>
          <Button variant="primary" onClick={onClose}>Apply</Button>
        </div>
      </div>
    </div>
  )
}

// ── Page ────────────────────────────────────────────────────────────

export default function ParksPage() {
  const [searchParams] = useSearchParams()
  const highlightedParkId = searchParams.get('park')

  const [query, setQuery]                         = useState('')
  const [selectedCategory, setSelectedCategory]   = useState<CategoryBadge | ''>('')
  const [selectedAmenities, setSelectedAmenities] = useState<Amenity[]>([])
  const [isFiltersOpen, setIsFiltersOpen]         = useState(false)

  const { data: parks = [], isLoading, isError, error, refetch } = useParks()

  const filteredParks = useMemo(() => {
    let result = parks

    if (query.trim()) {
      const q = query.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q) ||
          p.amenities.some((a) => a.toLowerCase().includes(q)),
      )
    }

    if (selectedCategory) {
      result = result.filter((p) => p.categoryBadge === selectedCategory)
    }

    if (selectedAmenities.length > 0) {
      result = result.filter((p) =>
        selectedAmenities.every((a) => p.amenities.includes(a)),
      )
    }

    if (highlightedParkId) {
      const idx = result.findIndex((p) => p.id === highlightedParkId)
      if (idx > 0) {
        result = [result[idx], ...result.slice(0, idx), ...result.slice(idx + 1)]
      }
    }

    return result
  }, [parks, query, selectedCategory, selectedAmenities, highlightedParkId])

  function toggleAmenity(amenity: Amenity) {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity],
    )
  }

  function clearAllFilters() {
    setQuery('')
    setSelectedCategory('')
    setSelectedAmenities([])
  }

  const activeFilterCount = (selectedCategory ? 1 : 0) + selectedAmenities.length
  const hasActiveFilters  = !!query || activeFilterCount > 0

  return (
    <div className="mx-auto max-w-content flex flex-col gap-5 pb-4">

      {/* ── Page header ──────────────────────────────────────────── */}
      <div>
        <h1 className="font-headline text-2xl font-semibold text-terra-on-surface">
          Explore Parks
        </h1>
        {!isLoading && !isError && (
          <p className="mt-0.5 text-sm text-terra-on-surface-variant">
            {filteredParks.length}{' '}
            {filteredParks.length === 1 ? 'park' : 'parks'} near you
          </p>
        )}
      </div>

      {/* ── Search + Filters row ─────────────────────────────────── */}
      <div className="flex gap-2 items-center">
        <div className="flex-1">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search parks, amenities…"
            aria-label="Search parks"
          />
        </div>
        <button
          type="button"
          onClick={() => setIsFiltersOpen(true)}
          className={cn(
            'flex items-center gap-1.5 shrink-0 px-3 h-10 rounded-terra border text-sm font-medium transition-colors focus-ring',
            activeFilterCount > 0
              ? 'bg-terra-primary text-terra-on-primary border-terra-primary'
              : 'bg-terra-surface-container-lowest text-terra-on-surface border-terra-outline-variant hover:bg-terra-surface-container',
          )}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {activeFilterCount > 0 && (
            <span className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-terra-on-primary/20 text-[10px] font-bold leading-none">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Active filter result count */}
      {hasActiveFilters && !isLoading && !isError && (
        <div className="flex items-center justify-between -mt-2">
          <p className="text-xs text-terra-on-surface-variant">
            {filteredParks.length} result{filteredParks.length !== 1 ? 's' : ''} for current filters
          </p>
          <Button variant="ghost" size="sm" onClick={clearAllFilters}>
            Clear all
          </Button>
        </div>
      )}

      {/* ── Loading skeletons ─────────────────────────────────────── */}
      {isLoading && (
        <div role="status" aria-label="Loading parks" className="flex flex-col gap-4">
          {Array.from({ length: SKELETON_COUNT }, (_, i) => (
            <ParkListingCardSkeleton key={i} />
          ))}
        </div>
      )}

      {/* ── Error state ───────────────────────────────────────────── */}
      {isError && !isLoading && (
        <div
          role="alert"
          className="flex flex-col items-center gap-4 rounded-terra border border-terra-error-container bg-terra-error-container/40 px-6 py-10 text-center"
        >
          <AlertTriangle className="h-8 w-8 text-terra-error" aria-hidden />
          <div className="space-y-1">
            <p className="font-semibold text-terra-on-surface">Couldn't load parks</p>
            <p className="text-sm text-terra-on-surface-variant">
              {error instanceof Error ? error.message : 'Check your connection and try again.'}
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      )}

      {/* ── Hero + grid layout ────────────────────────────────────── */}
      {!isLoading && !isError && filteredParks.length > 0 && (
        <div className="flex flex-col gap-4">
          {/* Hero — always the first (or highlighted) park */}
          <div
            id={`park-${filteredParks[0].id}`}
            className={filteredParks[0].id === highlightedParkId ? 'ring-2 ring-terra-primary/60 ring-offset-2 rounded-terra' : undefined}
          >
            <ParkHeroCard park={filteredParks[0]} />
          </div>

          {/* Grid — remaining parks, 2-col mobile / 3-col sm+ */}
          {filteredParks.length > 1 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filteredParks.slice(1).map((park) => (
                <div
                  key={park.id}
                  id={`park-${park.id}`}
                  className={park.id === highlightedParkId ? 'ring-2 ring-terra-primary/60 ring-offset-2 rounded-terra' : undefined}
                >
                  <ParkGridCard park={park} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Filtered empty state ──────────────────────────────────── */}
      {!isLoading && !isError && filteredParks.length === 0 && parks.length > 0 && (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <SearchIcon className="h-10 w-10 text-terra-outline-variant" aria-hidden />
          <div className="space-y-1">
            <p className="font-semibold text-terra-on-surface">No parks match your filters</p>
            <p className="text-sm text-terra-on-surface-variant max-w-xs mx-auto">
              Try adjusting your search or removing some of the active filters.
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={clearAllFilters}>
            Clear filters
          </Button>
        </div>
      )}

      {/* ── Truly empty ───────────────────────────────────────────── */}
      {!isLoading && !isError && parks.length === 0 && (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <MapPin className="h-10 w-10 text-terra-outline-variant" aria-hidden />
          <div className="space-y-1">
            <p className="font-semibold text-terra-on-surface">No parks found nearby</p>
            <p className="text-sm text-terra-on-surface-variant">
              Parks in your area will appear here once they're added.
            </p>
          </div>
        </div>
      )}

      {/* ── Filters sheet ─────────────────────────────────────────── */}
      {isFiltersOpen && (
        <FiltersSheet
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedAmenities={selectedAmenities}
          toggleAmenity={toggleAmenity}
          clearAllFilters={clearAllFilters}
          onClose={() => setIsFiltersOpen(false)}
        />
      )}
    </div>
  )
}
