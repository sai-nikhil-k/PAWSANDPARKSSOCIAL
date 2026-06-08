import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '@/lib/constants/navigation'
import { cn } from '@/lib/utils/cn'

/** Horizontal tab strip — shown only on desktop (md+). */
export default function NavigationTabBar() {
  return (
    <nav aria-label="Primary navigation" className="flex">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon
        return (
          <NavLink
            key={item.route}
            to={item.route}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-1.5 px-5 py-3.5 text-sm font-medium transition-colors',
                'border-b-[3px] -mb-px',
                isActive
                  ? 'border-terra-primary text-terra-primary'
                  : 'border-transparent text-terra-on-surface-variant hover:text-terra-on-surface hover:bg-terra-surface-container/60',
              )
            }
          >
            <Icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        )
      })}
    </nav>
  )
}
