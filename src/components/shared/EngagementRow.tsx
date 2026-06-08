import { Heart, MessageCircle, Share2 } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface EngagementRowProps {
  postId: string
  likes: number
  commentCount: number
  isLikedByMe: boolean
  onLike?: (postId: string) => void
  onComment?: (postId: string) => void
  onShare?: (postId: string) => void
  className?: string
}

export function EngagementRow({
  postId,
  likes,
  commentCount,
  isLikedByMe,
  onLike,
  onComment,
  onShare,
  className,
}: EngagementRowProps) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      {/* Like */}
      <button
        type="button"
        aria-label={isLikedByMe ? 'Unlike post' : 'Like post'}
        aria-pressed={isLikedByMe}
        onClick={() => onLike?.(postId)}
        className="flex items-center gap-1.5 text-sm text-terra-on-surface-variant hover:text-terra-primary transition-colors focus-ring rounded"
      >
        <Heart
          className={cn(
            'h-4 w-4 transition-colors',
            isLikedByMe ? 'fill-terra-error text-terra-error' : '',
          )}
        />
        <span>{likes}</span>
      </button>

      {/* Comment */}
      <button
        type="button"
        aria-label="View comments"
        onClick={() => onComment?.(postId)}
        className="flex items-center gap-1.5 text-sm text-terra-on-surface-variant hover:text-terra-primary transition-colors focus-ring rounded"
      >
        <MessageCircle className="h-4 w-4" />
        <span>{commentCount}</span>
      </button>

      {/* Share */}
      <button
        type="button"
        aria-label="Share post"
        onClick={() => onShare?.(postId)}
        className="flex items-center gap-1.5 text-sm text-terra-on-surface-variant hover:text-terra-primary transition-colors focus-ring rounded"
      >
        <Share2 className="h-4 w-4" />
      </button>
    </div>
  )
}
