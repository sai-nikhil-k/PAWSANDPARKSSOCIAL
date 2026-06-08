import { useEffect, useRef, useState } from 'react'
import { X, ImageIcon, MapPin } from 'lucide-react'
import { useUIStore, useAuthStore } from '@/store'
import { useCreatePost } from '@/hooks/usePosts'
import { useParks } from '@/hooks/useParks'
import { Avatar, Button, StarRating } from '@/components/ui'
import { cn } from '@/lib/utils/cn'

const MAX_CHARS = 280

/**
 * Full post composer modal.
 * Visibility is driven by useUIStore.isComposerOpen.
 * Mount once inside AppShell — it self-shows/hides.
 */
export function ComposerModal() {
  const { isComposerOpen, closeComposer, showToast } = useUIStore()
  const user = useAuthStore((s) => s.user)
  const { mutate: createPost, isPending } = useCreatePost()
  const { data: parks = [] } = useParks()

  const [bodyText, setBodyText]     = useState('')
  const [parkId, setParkId]         = useState('')
  const [parkRating, setParkRating] = useState(0)
  const [mediaUrl, setMediaUrl]     = useState('')

  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Focus textarea when modal opens; reset form when it closes
  useEffect(() => {
    if (isComposerOpen) {
      setTimeout(() => textareaRef.current?.focus(), 50)
    } else {
      setBodyText('')
      setParkId('')
      setParkRating(0)
      setMediaUrl('')
    }
  }, [isComposerOpen])

  // Close on Escape
  useEffect(() => {
    if (!isComposerOpen) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isPending) closeComposer()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isComposerOpen, closeComposer, isPending])

  if (!isComposerOpen) return null

  const charsLeft   = MAX_CHARS - bodyText.length
  const isOverLimit = charsLeft < 0
  const canSubmit   = bodyText.trim().length > 0 && !isOverLimit && !isPending

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) return

    createPost(
      {
        bodyText:   bodyText.trim(),
        parkId:     parkId || undefined,
        parkRating: parkId && parkRating > 0 ? parkRating : undefined,
        mediaUrl:   mediaUrl.trim() || undefined,
      },
      {
        onSuccess: () => {
          closeComposer()
          showToast('Post shared with the neighbourhood!', 'success')
        },
        onError: () => {
          showToast('Failed to post. Please try again.', 'error')
        },
      },
    )
  }

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-terra-inverse-surface/40 backdrop-blur-sm"
      onClick={() => { if (!isPending) closeComposer() }}
      role="presentation"
    >
      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="composer-title"
        className="w-full max-w-lg bg-terra-surface-container-lowest rounded-terra shadow-terra-md animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-terra-outline-variant/30">
          <h2
            id="composer-title"
            className="font-headline text-base font-semibold text-terra-on-surface"
          >
            New Post
          </h2>
          <button
            type="button"
            onClick={closeComposer}
            disabled={isPending}
            aria-label="Close composer"
            className="rounded-terra p-1.5 text-terra-on-surface-variant hover:bg-terra-surface-container transition-colors focus-ring disabled:opacity-40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="px-5 py-4 space-y-4">
            {/* Author row */}
            {user && (
              <div className="flex items-center gap-3">
                <Avatar src={user.avatarUrl} alt={user.displayName} size="sm" />
                <span className="text-sm font-medium text-terra-on-surface">
                  {user.displayName}
                </span>
              </div>
            )}

            {/* Body textarea */}
            <div className="relative">
              <textarea
                ref={textareaRef}
                value={bodyText}
                onChange={(e) => setBodyText(e.target.value)}
                placeholder="What happened on your walk today?"
                rows={4}
                className={cn(
                  'w-full resize-none rounded-terra bg-terra-surface-container',
                  'px-3 py-2.5 pb-7 text-sm text-terra-on-surface',
                  'placeholder:text-terra-on-surface-variant',
                  'border transition-colors',
                  'focus:outline-none focus:ring-2 focus:ring-terra-primary/50 focus:border-transparent',
                  isOverLimit
                    ? 'border-terra-error'
                    : 'border-terra-outline-variant',
                )}
              />
              <span
                className={cn(
                  'absolute bottom-2.5 right-3 text-xs tabular-nums',
                  isOverLimit
                    ? 'text-terra-error font-semibold'
                    : charsLeft < 40
                    ? 'text-terra-tertiary'
                    : 'text-terra-on-surface-variant',
                )}
              >
                {charsLeft}
              </span>
            </div>

            {/* Park selector */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-medium text-terra-on-surface-variant uppercase tracking-wide">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                Tag a park
              </label>
              <select
                value={parkId}
                onChange={(e) => { setParkId(e.target.value); setParkRating(0) }}
                className={cn(
                  'w-full rounded-terra bg-terra-surface-container px-3 py-2 text-sm',
                  'border border-terra-outline-variant text-terra-on-surface',
                  'focus:outline-none focus:ring-2 focus:ring-terra-primary/50 focus:border-transparent',
                )}
              >
                <option value="">No park tagged</option>
                {parks.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Star rating — only when a park is selected */}
            {parkId && (
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-terra-on-surface-variant uppercase tracking-wide">
                  Rate your visit
                </p>
                <StarRating
                  rating={parkRating}
                  onChange={setParkRating}
                  size="lg"
                  showValue={false}
                />
              </div>
            )}

            {/* Image URL */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-medium text-terra-on-surface-variant uppercase tracking-wide">
                <ImageIcon className="h-3.5 w-3.5" aria-hidden />
                Image URL
              </label>
              <input
                type="url"
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                placeholder="https://…"
                className={cn(
                  'w-full rounded-terra bg-terra-surface-container px-3 py-2 text-sm',
                  'border border-terra-outline-variant',
                  'text-terra-on-surface placeholder:text-terra-on-surface-variant',
                  'focus:outline-none focus:ring-2 focus:ring-terra-primary/50 focus:border-transparent',
                )}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-terra-outline-variant/30">
            <Button
              type="button"
              variant="ghost"
              onClick={closeComposer}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={!canSubmit}
              loading={isPending}
            >
              Post
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
