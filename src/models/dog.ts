export type PersonalityTag =
  | 'Active'
  | 'Napper'
  | 'Playful'
  | 'Shy'
  | 'Social'
  | 'Calm'
  | 'Energetic'
  | 'Protective'

export interface Dog {
  id: string
  ownerId: string
  name: string
  breed: string
  age: string         // e.g. "2 years", "6 months"
  avatarUrl: string
  personalityTag: PersonalityTag
}
