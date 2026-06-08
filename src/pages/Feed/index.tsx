import { useCallback, useEffect, useRef } from 'react'
import { AlertTriangle, RefreshCw, TreePine } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useFeed, useToggleLike } from '@/hooks/usePosts'
import { useUIStore } from '@/store'
import { PostCard } from '@/components/shared/PostCard'
import { PostComposer } from '@/components/shared/PostComposer'
import { PostCardSkeleton } from '@/components/shared/PostCardSkeleton'
import { Button, Spinner } from '@/components/ui'
import { ROUTES } from '@/router/routes'

const SKELETON_COUNT = 3

export default function FeedPage() {
  const { openComposer, showToast } = useUIStore()
  const navigate = useNavigate()

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isRefetching,
    isError,
    error,
    refetch,
  } = useFeed()

  const { mutate: toggleLike } = useToggleLike()
  const sentinelRef = useRef<HTMLDivElement>(null)

  // Trigger next-page fetch when the invisible sentinel scrolls into view
  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage()
        }
      },
      { rootMargin: '300px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [fetchNextPage, hasNextPage, isFetchingNextPage])

  const posts = data?.pages.flatMap((p) => p.items) ?? []

  // True only during a background refetch (after create/mutation), not during
  // initial load or next-page fetches — those have their own indicators
  const isBackgroundRefreshing = isRefetching && !isLoading && !isFetchingNextPage

  const handleShare = useCallback(
    async (postId: string) => {
      const url = `${window.location.origin}${ROUTES.FEED}?post=${postId}`
      if (navigator.share) {
        try {
          await navigator.share({ title: 'Paws & Parks', url })
        } catch {
          // AbortError = user dismissed the share sheet — not an error to surface
        }
      } else {
        try {
          await navigator.clipboard.writeText(url)
          showToast('Link copied to clipboard', 'success')
        } catch {
          showToast('Could not copy link', 'error')
        }
      }
    },
    [showToast],
  )

  const handleComment = useCallback(
    (_postId: string) => {
      showToast('Comments coming soon', 'info')
    },
    [showToast],
  )

  return (
    <div className="mx-auto max-w-content flex flex-col gap-4 pb-4">

      {/* Collapsed composer row — clicking any element opens the full modal */}
      <PostComposer onExpand={openComposer} />

      {/* Subtle refresh banner — shown while feed re-syncs after a mutation */}
      {isBackgroundRefreshing && (
        <div
          role="status"
          aria-label="Refreshing feed"
          className="flex items-center justify-center gap-2 py-1.5 text-xs text-terra-on-surface-variant"
        >
          <RefreshCw className="h-3 w-3 animate-spin" aria-hidden />
          <span>Refreshing…</span>
        </div>
      )}

      {/* ── Initial load ─────────────────────────────────────────── */}
      {isLoading && (
        <div
          role="status"
          aria-label="Loading feed"
          className="flex flex-col gap-4"
        >
          {Array.from({ length: SKELETON_COUNT }, (_, i) => (
            <PostCardSkeleton key={i} />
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
            <p className="font-semibold text-terra-on-surface">Couldn't load the feed</p>
            <p className="text-sm text-terra-on-surface-variant">
              {error instanceof Error
                ? error.message
                : 'Something went wrong. Check your connection and try again.'}
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      )}

      {/* ── Post list ─────────────────────────────────────────────── */}
      {posts.length > 0 && (
        <section aria-label="Neighbourhood feed">
          <ul
            className="flex flex-col gap-4 list-none m-0 p-0"
            aria-live="polite"
            aria-relevant="additions"
          >
            {posts.map((post) => (
              <li key={post.id}>
                <PostCard
                  post={post}
                  onLike={(postId) => toggleLike(postId)}
                  onComment={handleComment}
                  onShare={handleShare}
                  onParkClick={(parkId) =>
                    navigate(`${ROUTES.PARKS}?park=${parkId}`)
                  }
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Sentinel: IntersectionObserver fires fetchNextPage when this enters view */}
      <div ref={sentinelRef} className="h-px" aria-hidden />

      {/* ── Fetching next page ────────────────────────────────────── */}
      {isFetchingNextPage && (
        <div
          role="status"
          aria-label="Loading more posts"
          className="flex justify-center py-4"
        >
          <Spinner size="md" />
        </div>
      )}

      {/* ── End of feed ───────────────────────────────────────────── */}
      {!isLoading && !hasNextPage && posts.length > 0 && !isFetchingNextPage && (
        <p
          className="py-6 text-center text-sm text-terra-on-surface-variant select-none"
          aria-live="polite"
        >
          You're all caught up 🐾
        </p>
      )}

      {/* ── Empty state ───────────────────────────────────────────── */}
      {!isLoading && !isError && posts.length === 0 && (
        <div className="flex flex-col items-center gap-5 py-20 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-terra-primary-fixed">
            <TreePine className="h-10 w-10 text-terra-primary" aria-hidden />
          </div>
          <div className="space-y-1.5">
            <p className="font-headline text-lg font-semibold text-terra-on-surface">
              Your trail is quiet
            </p>
            <p className="mx-auto max-w-xs text-sm text-terra-on-surface-variant">
              Be the first to post an update from the park. Your neighbours are waiting.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={openComposer}>
            Share something
          </Button>
        </div>
      )}

    </div>
  )
}
