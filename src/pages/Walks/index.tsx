import { useEffect, useState } from 'react'
import { AlertTriangle, Clock, Plus, Route, TrendingUp, X } from 'lucide-react'
import { useAuthStore, useUIStore } from '@/store'
import { useWalks, useWalkStats, useStartWalk } from '@/hooks/useWalks'
import { useMyDogs } from '@/hooks/useProfile'
import { useParks } from '@/hooks/useParks'
import { StatsWidget, WalkHistoryCard, WalkHistoryCardSkeleton } from '@/components/shared'
import { AppImage, Button, Skeleton } from '@/components/ui'
import { PLACEHOLDER_DOG } from '@/lib/constants/placeholders'
import { formatDistance, formatTotalTime } from '@/lib/utils/format'
import { cn } from '@/lib/utils/cn'
import type { StartWalkPayload } from '@/models'

const SKELETON_COUNT = 3

export default function WalksPage() {
  const user              = useAuthStore((s) => s.user)
  const { showToast }     = useUIStore()
  const [isNewWalkOpen, setIsNewWalkOpen] = useState(false)

  const userId = user?.id ?? ''

  const {
    data: walks = [],
    isLoading: isLoadingWalks,
    isError: isWalksError,
    error: walksError,
    refetch: refetchWalks,
  } = useWalks(userId)

  const {
    data: stats,
    isLoading: isLoadingStats,
  } = useWalkStats(userId)

  return (
    <div className="mx-auto max-w-content flex flex-col gap-6 pb-4">

      {/* ── Page header ──────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-headline text-2xl font-semibold text-terra-on-surface">
          My Walks
        </h1>
        <Button
          variant="primary"
          size="sm"
          iconLeft={<Plus className="h-4 w-4" />}
          onClick={() => setIsNewWalkOpen(true)}
        >
          Log Walk
        </Button>
      </div>

      {/* ── Stats dashboard ───────────────────────────────────────── */}
      <section aria-label="Walk statistics">
        {isLoadingStats ? (
          <div className="grid grid-cols-3 gap-3" role="status" aria-label="Loading statistics">
            {Array.from({ length: 3 }, (_, i) => (
              <div
                key={i}
                className={cn(
                  'rounded-terra p-4 flex flex-col items-center gap-2',
                  i === 0 ? 'bg-terra-primary' : 'bg-terra-surface-container-lowest',
                )}
              >
                <Skeleton className={cn('h-5 w-5 rounded', i === 0 && 'opacity-40')} />
                <Skeleton className={cn('h-7 w-14', i === 0 && 'opacity-40')} />
                <Skeleton className={cn('h-3 w-20', i === 0 && 'opacity-40')} />
              </div>
            ))}
          </div>
        ) : stats ? (
          <div className="grid grid-cols-3 gap-3">
            <StatsWidget
              icon={<Route className="h-5 w-5" />}
              value={formatDistance(stats.totalDistanceKm)}
              label="Total Distance"
              featured
            />
            <StatsWidget
              icon={<Clock className="h-5 w-5" />}
              value={formatTotalTime(stats.totalTimeMinutes)}
              label="Time on Trail"
            />
            <StatsWidget
              icon={<TrendingUp className="h-5 w-5" />}
              value={stats.walksThisWeek.toString()}
              label="This Week"
            />
          </div>
        ) : null}
      </section>

      {/* ── Walk history ──────────────────────────────────────────── */}
      <section aria-label="Walk history">
        <h2 className="font-headline text-lg font-semibold text-terra-on-surface mb-4">
          Recent History
        </h2>

        {/* Loading skeletons */}
        {isLoadingWalks && (
          <div role="status" aria-label="Loading walks" className="flex flex-col gap-4">
            {Array.from({ length: SKELETON_COUNT }, (_, i) => (
              <WalkHistoryCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Error state */}
        {isWalksError && !isLoadingWalks && (
          <div
            role="alert"
            className="flex flex-col items-center gap-4 rounded-terra border border-terra-error-container bg-terra-error-container/40 px-6 py-10 text-center"
          >
            <AlertTriangle className="h-8 w-8 text-terra-error" aria-hidden />
            <div className="space-y-1">
              <p className="font-semibold text-terra-on-surface">Couldn't load walk history</p>
              <p className="text-sm text-terra-on-surface-variant">
                {walksError instanceof Error
                  ? walksError.message
                  : 'Check your connection and try again.'}
              </p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => refetchWalks()}>
              Try again
            </Button>
          </div>
        )}

        {/* Walk list */}
        {!isLoadingWalks && !isWalksError && walks.length > 0 && (
          <ul className="flex flex-col gap-4 list-none m-0 p-0">
            {walks.map((walk) => (
              <li key={walk.id}>
                <WalkHistoryCard walk={walk} />
              </li>
            ))}
          </ul>
        )}

        {/* Empty state */}
        {!isLoadingWalks && !isWalksError && walks.length === 0 && (
          <div className="flex flex-col items-center gap-5 py-16 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-terra-primary-fixed">
              <Route className="h-10 w-10 text-terra-primary" aria-hidden />
            </div>
            <div className="space-y-1.5">
              <p className="font-headline text-lg font-semibold text-terra-on-surface">
                No walks yet
              </p>
              <p className="mx-auto max-w-xs text-sm text-terra-on-surface-variant">
                Log your first walk and start building your trail history.
              </p>
            </div>
            <Button
              variant="primary"
              size="sm"
              iconLeft={<Plus className="h-4 w-4" />}
              onClick={() => setIsNewWalkOpen(true)}
            >
              Log Your First Walk
            </Button>
          </div>
        )}
      </section>

      {/* ── Log Walk modal ────────────────────────────────────────── */}
      {isNewWalkOpen && (
        <StartWalkModal
          userId={userId}
          onClose={() => setIsNewWalkOpen(false)}
          onSuccess={() => {
            setIsNewWalkOpen(false)
            showToast('Walk logged!', 'success')
          }}
          onError={() => showToast('Could not log walk. Try again.', 'error')}
        />
      )}
    </div>
  )
}

// ── StartWalkModal ──────────────────────────────────────────────────
// Local modal — only used from this page. Follows the same structural
// pattern as ComposerModal (backdrop + dialog + form + footer).

interface StartWalkModalProps {
  userId: string
  onClose: () => void
  onSuccess: () => void
  onError: () => void
}

function StartWalkModal({ userId, onClose, onSuccess, onError }: StartWalkModalProps) {
  const [name, setName]                         = useState('')
  const [selectedDogIds, setSelectedDogIds]     = useState<string[]>([])
  const [parkId, setParkId]                     = useState('')

  const { data: dogs = [] }              = useMyDogs(userId)
  const { data: parks = [] }             = useParks()
  const { mutate: startWalk, isPending } = useStartWalk(userId)

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isPending) onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose, isPending])

  function toggleDog(dogId: string) {
    setSelectedDogIds((prev) =>
      prev.includes(dogId) ? prev.filter((id) => id !== dogId) : [...prev, dogId],
    )
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || isPending) return

    const payload: StartWalkPayload = {
      name: name.trim(),
      dogIds: selectedDogIds,
      parkId: parkId || undefined,
    }
    startWalk(payload, { onSuccess, onError })
  }

  const canSubmit = name.trim().length > 0 && !isPending

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-terra-inverse-surface/40 backdrop-blur-sm"
      onClick={() => { if (!isPending) onClose() }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="start-walk-title"
        className="w-full max-w-md bg-terra-surface-container-lowest rounded-terra shadow-terra-md animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-terra-outline-variant/30">
          <h2
            id="start-walk-title"
            className="font-headline text-base font-semibold text-terra-on-surface"
          >
            Log a Walk
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            aria-label="Close"
            className="rounded-terra p-1.5 text-terra-on-surface-variant hover:bg-terra-surface-container transition-colors focus-ring disabled:opacity-40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="px-5 py-4 space-y-4">

            {/* Walk name */}
            <div className="space-y-1.5">
              <label
                htmlFor="walk-name"
                className="text-xs font-medium text-terra-on-surface-variant uppercase tracking-wide"
              >
                Walk Name
              </label>
              <input
                id="walk-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Morning stroll, Sunset run…"
                autoFocus
                className={cn(
                  'w-full rounded-terra bg-terra-surface-container px-3 py-2 text-sm',
                  'border border-terra-outline-variant text-terra-on-surface',
                  'placeholder:text-terra-on-surface-variant',
                  'focus:outline-none focus:ring-2 focus:ring-terra-primary/50 focus:border-transparent',
                )}
              />
            </div>

            {/* Dog selector — only shown when the user has dogs */}
            {dogs.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-terra-on-surface-variant uppercase tracking-wide">
                  Which dogs came along?
                </p>
                <div className="flex flex-wrap gap-2">
                  {dogs.map((dog) => {
                    const selected = selectedDogIds.includes(dog.id)
                    return (
                      <button
                        key={dog.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleDog(dog.id)}
                        className={cn(
                          'flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium',
                          'border transition-colors focus-ring',
                          selected
                            ? 'bg-terra-primary text-terra-on-primary border-transparent'
                            : 'bg-terra-surface-container-lowest text-terra-on-surface-variant border-terra-outline-variant hover:bg-terra-surface-container',
                        )}
                      >
                        <AppImage
                          src={dog.avatarUrl}
                          alt=""
                          aria-hidden
                          fallbackSrc={PLACEHOLDER_DOG}
                          className="h-5 w-5 rounded-full object-cover"
                        />
                        {dog.name}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Park selector */}
            <div className="space-y-1.5">
              <label
                htmlFor="walk-park"
                className="text-xs font-medium text-terra-on-surface-variant uppercase tracking-wide"
              >
                Park (optional)
              </label>
              <select
                id="walk-park"
                value={parkId}
                onChange={(e) => setParkId(e.target.value)}
                className={cn(
                  'w-full rounded-terra bg-terra-surface-container px-3 py-2 text-sm',
                  'border border-terra-outline-variant text-terra-on-surface',
                  'focus:outline-none focus:ring-2 focus:ring-terra-primary/50 focus:border-transparent',
                )}
              >
                <option value="">No park selected</option>
                {parks.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-terra-outline-variant/30">
            <Button type="button" variant="ghost" onClick={onClose} disabled={isPending}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={!canSubmit} loading={isPending}>
              Log Walk
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
