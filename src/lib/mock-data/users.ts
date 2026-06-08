import type { User, AuthUser } from '@/models'

export const MOCK_AUTH_USER: AuthUser = {
  id: 'user-001',
  email: 'goodboy@terra.app',
  username: 'good_boy',
  displayName: 'Good Boy',
  avatarUrl: 'https://i.pravatar.cc/150?img=11',
  bannerUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200&q=80',
  bio: "I've lived in the neighborhood for 5 years and know all the best secret trails. Always up for an early morning walk!",
  tagline: 'Aspiring Pet Photographer & Park Explorer',
  role: 'Local Walker',
  walksCompleted: 124,
  joinedAt: '2021-03-15T00:00:00.000Z',
}

export const MOCK_USERS: User[] = [
  MOCK_AUTH_USER,
  {
    id: 'user-002',
    username: 'sarah_jenkins',
    displayName: 'Sarah Jenkins',
    avatarUrl: 'https://i.pravatar.cc/150?img=5',
    bio: 'Golden Retriever mom. Park enthusiast.',
    tagline: 'Morning walker, sunset chaser',
    role: 'Trail Blazer',
    walksCompleted: 312,
    joinedAt: '2020-07-01T00:00:00.000Z',
  },
  {
    id: 'user-003',
    username: 'mark_thompson',
    displayName: 'Mark Thompson',
    avatarUrl: 'https://i.pravatar.cc/150?img=3',
    bio: 'Adventure seeker and secret grove finder.',
    tagline: 'Off the beaten path',
    role: 'Park Regular',
    walksCompleted: 87,
    joinedAt: '2022-01-20T00:00:00.000Z',
  },
  {
    id: 'user-004',
    username: 'emma_lawrence',
    displayName: 'Emma Lawrence',
    avatarUrl: 'https://i.pravatar.cc/150?img=9',
    bio: 'Community organiser. Fetch meet coordinator.',
    tagline: 'Building the pack, one walk at a time',
    role: 'Community Guide',
    walksCompleted: 205,
    joinedAt: '2020-11-10T00:00:00.000Z',
  },
]
