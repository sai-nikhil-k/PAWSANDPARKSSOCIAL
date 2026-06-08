import type { Post } from '@/models'
import { Heart } from 'lucide-react'
import { AppImage } from '@/components/ui'
import { PLACEHOLDER_POST } from '@/lib/constants/placeholders'

interface PostImageGridProps {
  posts: Post[]
  onPostClick?: (postId: string) => void
}

/**
 * 3-column image grid shown on the Profile screen.
 * Only renders posts that have a mediaUrl.
 */
export function PostImageGrid({ posts, onPostClick }: PostImageGridProps) {
  const photoPosts = posts.filter((p) => p.mediaUrl)

  if (photoPosts.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-terra-on-surface-variant">
        No photos posted yet.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-3 gap-1 sm:gap-2">
      {photoPosts.map((post) => (
        <button
          key={post.id}
          type="button"
          onClick={() => onPostClick?.(post.id)}
          className="group relative aspect-square overflow-hidden rounded-terra focus-ring"
        >
          <AppImage
            src={post.mediaUrl}
            alt={post.bodyText || 'Community photo'}
            fallbackSrc={PLACEHOLDER_POST}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {/* Hover overlay with like count */}
          <div className="absolute inset-0 flex items-center justify-center bg-terra-inverse-surface/40 opacity-0 transition-opacity group-hover:opacity-100">
            <span className="flex items-center gap-1 text-white text-sm font-semibold">
              <Heart className="h-4 w-4 fill-white" aria-hidden />
              {post.likes}
            </span>
          </div>
        </button>
      ))}
    </div>
  )
}
