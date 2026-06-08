import type { Post, CreatePostPayload, PaginatedResult } from '@/models'
import { MOCK_AUTH_USER, MOCK_POSTS } from '@/lib/mock-data'
import { mockFetch } from './client'

// In-memory mutable copy — mutations persist within the session
let posts = [...MOCK_POSTS]

export const postsApi = {
  /** Paginated feed. Returns newest first with pagination metadata. */
  getFeed(page = 0, limit = 10): Promise<PaginatedResult<Post>> {
    const start  = page * limit
    const items  = posts.slice(start, start + limit)
    const hasMore = start + limit < posts.length
    return mockFetch({
      items,
      nextPage: hasMore ? page + 1 : null,
      hasMore,
    })
  },

  /** Posts authored by a specific user (for Profile grid). */
  getPostsByUser(userId: string): Promise<Post[]> {
    return mockFetch(posts.filter((p) => p.authorId === userId))
  },

  /** Create a new post; prepends to the in-memory list. */
  async createPost(payload: CreatePostPayload): Promise<Post> {
    const newPost: Post = {
      id: `post-${Date.now()}`,
      authorId: MOCK_AUTH_USER.id,
      authorName: MOCK_AUTH_USER.displayName,
      authorAvatarUrl: MOCK_AUTH_USER.avatarUrl,
      authorRole: MOCK_AUTH_USER.role,
      timestamp: new Date().toISOString(),
      parkId: payload.parkId,
      parkName: undefined,
      parkRating: payload.parkRating,
      bodyText: payload.bodyText,
      mediaUrl: payload.mediaUrl,
      likes: 0,
      commentCount: 0,
      isLikedByMe: false,
    }
    await mockFetch(null, 600)
    posts = [newPost, ...posts]
    return newPost
  },

  /** Toggle like; flips isLikedByMe and adjusts count. */
  async toggleLike(postId: string): Promise<Post> {
    await mockFetch(null, 200)
    posts = posts.map((p) => {
      if (p.id !== postId) return p
      const liked = !p.isLikedByMe
      return { ...p, isLikedByMe: liked, likes: liked ? p.likes + 1 : p.likes - 1 }
    })
    return posts.find((p) => p.id === postId)!
  },
}
