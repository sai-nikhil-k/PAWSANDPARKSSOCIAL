import { Newspaper, TreePine, Footprints, User, type LucideIcon } from 'lucide-react'
import { ROUTES } from '@/router/routes'

export interface NavItem {
  label: string
  route: string
  icon: LucideIcon
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Feed',    route: ROUTES.FEED,    icon: Newspaper  },
  { label: 'Parks',   route: ROUTES.PARKS,   icon: TreePine   },
  { label: 'My Walks', route: ROUTES.WALKS,   icon: Footprints },
  { label: 'Profile', route: ROUTES.PROFILE, icon: User       },
]
