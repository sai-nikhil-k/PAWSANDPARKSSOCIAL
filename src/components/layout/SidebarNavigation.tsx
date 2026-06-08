import { NavLink } from 'react-router-dom'
import { useAuthStore, useUIStore } from '@/store'
import { Avatar, Button } from '@/components/ui'
import { NAV_ITEMS } from '@/lib/constants/navigation'
import { cn } from '@/lib/utils/cn'

/** Persistent left-side navigation — desktop only (hidden on mobile). */
export default function SidebarNavigation() {
  const user = useAuthStore((s) => s.user)
  const { openComposer } = useUIStore()

  return (
    <div className="flex h-full flex-col gap-5 px-3 py-6">
      {/* User identity */}
      {user && (
        <div className="flex flex-col items-center gap-2.5 px-1 text-center">
          <Avatar src={user.avatarUrl} alt={user.displayName} size="lg" />
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-terra-on-surface leading-tight">
              {user.displayName}
            </p>
            <p className="text-xs text-terra-on-surface-variant">{user.role}</p>
          </div>
        </div>
      )}

      {/* Navigation links */}
      <nav aria-label="Main navigation" className="flex flex-col gap-0.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.route}
              to={item.route}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-terra-primary text-terra-on-primary'
                    : 'text-terra-on-surface-variant hover:bg-terra-surface-container hover:text-terra-on-surface',
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              {item.label}
            </NavLink>
          )
        })}
      </nav>

      {/* Post Update — pinned to sidebar bottom, opens composer modal */}
      <div className="mt-auto px-1">
        <Button
          variant="primary"
          className="w-full rounded-full"
          onClick={openComposer}
        >
          Post Update
        </Button>
      </div>
    </div>
  )
}
