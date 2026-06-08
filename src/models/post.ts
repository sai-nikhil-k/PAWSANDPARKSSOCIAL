export interface Post {
  id: string
  authorId: string
  authorName: string
  authorAvatarUrl: string
  authorRole: string
  timestamp: string      // ISO date string
  parkId?: string
  parkName?: string
  parkRating?: number    // author's rating for this visit, 1–5
  bodyText: string
  mediaUrl?: string      // image attached to post
  likes: number
  commentCount: number
  isLikedByMe: boolean
}

export interface CreatePostPayload {
  bodyText: string
  parkId?: string
  parkRating?: number
  mediaUrl?: string
}
