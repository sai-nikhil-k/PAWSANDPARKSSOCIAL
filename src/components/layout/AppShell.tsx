import { Outlet } from 'react-router-dom'
import TopAppBar from './TopAppBar'
import BottomNavBar from './BottomNavBar'
import SidebarNavigation from './SidebarNavigation'
import { Toaster } from '@/components/ui'
import { ComposerModal } from '@/components/shared/ComposerModal'

/**
 * Root layout shell — matches the Stitch two-column desktop design.
 *
 * Desktop (md+):
 *   ┌─ TopAppBar ───────────────────────────────┐
 *   ├─ SidebarNavigation (180px) │ <main>       │
 *   └───────────────────────────────────────────┘
 *
 * Mobile (<md):
 *   TopAppBar → <main> (scrollable) → BottomNavBar (fixed)
 */
export default function AppShell() {
  return (
    <div className="flex h-screen flex-col bg-terra-background">
      <TopAppBar />

      <div className="flex flex-1 min-h-0">
        {/* Sidebar — desktop only */}
        <aside
          aria-label="Sidebar navigation"
          className="hidden md:flex w-[180px] shrink-0 flex-col bg-terra-surface border-r border-terra-outline-variant/30 overflow-y-auto"
        >
          <SidebarNavigation />
        </aside>

        {/* Scrollable page content */}
        <main className="flex-1 min-w-0 overflow-y-auto">
          <div className="px-4 pt-4 pb-20 md:px-6 md:pt-6 md:pb-8">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile bottom nav — fixed overlay, hidden on desktop */}
      <BottomNavBar className="md:hidden" />

      {/* Global overlays — mounted once, visibility driven by UIStore */}
      <Toaster />
      <ComposerModal />
    </div>
  )
}
