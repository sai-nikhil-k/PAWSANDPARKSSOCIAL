import type { Dog } from '@/models'

export const MOCK_DOGS: Dog[] = [
  {
    id: 'dog-001',
    ownerId: 'user-001',
    name: 'Cooper',
    breed: 'Golden Retriever',
    age: '2 years',
    avatarUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80',
    personalityTag: 'Active',
  },
  {
    id: 'dog-002',
    ownerId: 'user-001',
    name: 'Luna',
    breed: 'Beagle',
    age: '4 years',
    avatarUrl: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&q=80',
    personalityTag: 'Napper',
  },
  {
    id: 'dog-003',
    ownerId: 'user-002',
    name: 'Luna',
    breed: 'Golden Retriever',
    age: '3 years',
    avatarUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80',
    personalityTag: 'Playful',
  },
  {
    id: 'dog-004',
    ownerId: 'user-003',
    name: 'Toby',
    breed: 'Border Collie',
    age: '5 years',
    avatarUrl: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400&q=80',
    personalityTag: 'Energetic',
  },
  {
    id: 'dog-005',
    ownerId: 'user-004',
    name: 'Buster',
    breed: 'Labrador Mix',
    age: '6 years',
    avatarUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&q=80',
    personalityTag: 'Social',
  },
]
