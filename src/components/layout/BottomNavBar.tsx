import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '@/lib/constants/navigation'
import { cn } from '@/lib/utils/cn'

interface BottomNavBarProps {
  className?: string
}

/** Fixed bottom navigation — shown only on mobile (< md). */
export default function BottomNavBar({ className }: BottomNavBarProps) {
  return (
    <nav
      aria-label="Tab navigation"
      className={cn(
        'fixed bottom-0 left-0 right-0 z-50',
        'bg-terra-surface border-t border-terra-outline-variant/30',
        'safe-area-inset-bottom',
        className,
      )}
    >
      <div className="flex">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.route}
              to={item.route}
              className={({ isActive }) =>
                cn(
                  'flex flex-1 flex-col items-center gap-1 py-3 text-xs font-medium transition-colors',
                  isActive
                    ? 'text-terra-primary'
                    : 'text-terra-on-surface-variant hover:text-terra-on-surface',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'flex h-8 w-14 items-center justify-center rounded-full transition-colors',
                      isActive && 'bg-terra-primary-container/40',
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  {item.label}
                </>
              )}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
