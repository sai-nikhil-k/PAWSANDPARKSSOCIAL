import { Search, Bell } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/router/routes'

/** Full-width top bar — brand logo left, utility icons right. */
export default function TopAppBar() {
  return (
    <header className="shrink-0 z-50 bg-terra-surface border-b border-terra-outline-variant/30 card-shadow">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        {/* Brand */}
        <Link
          to={ROUTES.FEED}
          className="font-headline text-xl font-semibold text-terra-primary tracking-tight"
        >
          Terra
        </Link>

        {/* Utility actions */}
        <div className="flex items-center gap-1">
          <button
            aria-label="Search"
            className="rounded-terra p-2 text-terra-on-surface-variant transition-colors hover:bg-terra-surface-container focus-ring"
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            aria-label="Notifications"
            className="rounded-terra p-2 text-terra-on-surface-variant transition-colors hover:bg-terra-surface-container focus-ring"
          >
            <Bell className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
