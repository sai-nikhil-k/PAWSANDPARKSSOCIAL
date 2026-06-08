import {
  useInfiniteQuery,
  useQuery,
  useMutation,
  useQueryClient,
  type InfiniteData,
} from '@tanstack/react-query'
import { postsApi } from '@/lib/api'
import type { CreatePostPayload, PaginatedResult, Post } from '@/models'

export const postKeys = {
  all:    ['posts'] as const,
  feed:   () => ['posts', 'feed'] as const,
  byUser: (userId: string) => ['posts', 'user', userId] as const,
}

/**
 * Infinite-scroll feed.
 * Consume: data.pages.flatMap(p => p.items)
 */
export function useFeed() {
  return useInfiniteQuery({
    queryKey: postKeys.feed(),
    queryFn: ({ pageParam }) => postsApi.getFeed(pageParam as number),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
  })
}

/** Posts authored by a specific user (Profile grid). */
export function useUserPosts(userId: string) {
  return useQuery({
    queryKey: postKeys.byUser(userId),
    queryFn: () => postsApi.getPostsByUser(userId),
    enabled: !!userId,
  })
}

/** Create a new post and reset the feed to page 0. */
export function useCreatePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreatePostPayload) => postsApi.createPost(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: postKeys.feed() })
    },
  })
}

/**
 * Toggle like with optimistic update.
 * Immediately flips the like in the cache so the UI responds instantly.
 * Rolls back on error, then syncs with server on settled.
 */
export function useToggleLike() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (postId: string) => postsApi.toggleLike(postId),

    onMutate: async (postId) => {
      // Prevent any in-flight refetch from overwriting the optimistic state
      await qc.cancelQueries({ queryKey: postKeys.feed() })

      const previous = qc.getQueryData<InfiniteData<PaginatedResult<Post>>>(postKeys.feed())

      qc.setQueryData<InfiniteData<PaginatedResult<Post>>>(postKeys.feed(), (old) => {
        if (!old) return old
        return {
          ...old,
          pages: old.pages.map((page) => ({
            ...page,
            items: page.items.map((post) =>
              post.id !== postId
                ? post
                : {
                    ...post,
                    isLikedByMe: !post.isLikedByMe,
                    likes: post.isLikedByMe ? post.likes - 1 : post.likes + 1,
                  }
            ),
          })),
        }
      })

      return { previous }
    },

    onError: (_err, _postId, context) => {
      if (context?.previous !== undefined) {
        qc.setQueryData(postKeys.feed(), context.previous)
      }
    },

    onSettled: () => {
      qc.invalidateQueries({ queryKey: postKeys.feed() })
    },
  })
}
