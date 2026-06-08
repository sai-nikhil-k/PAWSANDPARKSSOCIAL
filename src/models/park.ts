export type CategoryBadge =
  | 'Top Rated'
  | 'Dog Friendly'
  | 'Off-Leash'
  | 'Hidden Gem'
  | 'Family Favourite'
  | 'Newly Added'

export type Amenity =
  | 'Fenced Area'
  | 'Water Stations'
  | 'Waste Bags'
  | 'Parking'
  | 'Picnic Tables'
  | 'Agility Course'
  | 'Lighting'
  | 'Restrooms'
  | 'Shade'
  | 'Off-Leash Zone'

export interface Park {
  id: string
  name: string
  rating: number         // community average 1–5
  reviewCount: number
  amenities: Amenity[]
  categoryBadge: CategoryBadge
  imageUrl: string
  mapUrl: string
  address: string
  distanceKm?: number    // from current user location
  neighborhoodId?: string
}
