import type { Post } from '@/models'
import { AppImage, Avatar, Card } from '@/components/ui'
import { PLACEHOLDER_POST } from '@/lib/constants/placeholders'
import { RatingBadge } from './RatingBadge'
import { LocationChip } from './LocationChip'
import { UserRoleBadge } from './UserRoleBadge'
import { EngagementRow } from './EngagementRow'
import { timeAgo } from '@/lib/utils/format'
import type { UserRole } from '@/models'

interface PostCardProps {
  post: Post
  onLike?: (postId: string) => void
  onComment?: (postId: string) => void
  onShare?: (postId: string) => void
  onParkClick?: (parkId: string) => void
}

export function PostCard({ post, onLike, onComment, onShare, onParkClick }: PostCardProps) {
  return (
    <Card noPadding className="overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 p-5 pb-3">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar
            src={post.authorAvatarUrl}
            alt={post.authorName}
            size="md"
            className="shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-terra-on-surface truncate">
                {post.authorName}
              </span>
              <UserRoleBadge role={post.authorRole as UserRole} />
            </div>
            <div className="flex items-center gap-2 mt-0.5 flex-wrap">
              <span className="text-xs text-terra-on-surface-variant">
                {timeAgo(post.timestamp)}
              </span>
              {post.parkName && (
                <>
                  <span className="text-terra-outline-variant text-xs">·</span>
                  <LocationChip
                    parkName={post.parkName}
                    onClick={post.parkId ? () => onParkClick?.(post.parkId!) : undefined}
                  />
                </>
              )}
              {post.parkRating !== undefined && (
                <RatingBadge rating={post.parkRating} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Body text */}
      <p className="px-5 text-sm text-terra-on-surface leading-relaxed">
        {post.bodyText}
      </p>

      {/* Media */}
      {post.mediaUrl && (
        <div className="mt-3 mx-5 overflow-hidden rounded-terra">
          <AppImage
            src={post.mediaUrl}
            alt={post.bodyText || 'Post photo'}
            fallbackSrc={PLACEHOLDER_POST}
            className="w-full object-cover max-h-72"
          />
        </div>
      )}

      {/* Engagement */}
      <div className="px-5 py-4 mt-1">
        <EngagementRow
          postId={post.id}
          likes={post.likes}
          commentCount={post.commentCount}
          isLikedByMe={post.isLikedByMe}
          onLike={onLike}
          onComment={onComment}
          onShare={onShare}
        />
      </div>
    </Card>
  )
}
