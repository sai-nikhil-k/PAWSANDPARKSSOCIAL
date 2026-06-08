import { createBrowserRouter, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import AppShell from '@/components/layout/AppShell'
import { ErrorBoundary } from '@/components/layout/ErrorBoundary'
import NotFoundPage from '@/pages/NotFound'
import { Spinner } from '@/components/ui'
import { ROUTES } from './routes'

// Lazy-loaded page bundles — each tab is a separate chunk
const FeedPage    = lazy(() => import('@/pages/Feed'))
const ParksPage   = lazy(() => import('@/pages/Parks'))
const WalksPage   = lazy(() => import('@/pages/Walks'))
const ProfilePage = lazy(() => import('@/pages/Profile'))

function PageLoader() {
  return (
    <div className="flex h-full items-center justify-center py-24">
      <Spinner size="lg" />
    </div>
  )
}

/** Wraps each lazy page with Suspense + an ErrorBoundary.
 *  The ErrorBoundary catches chunk-load failures and React render errors. */
function withSuspense(Component: React.ComponentType) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageLoader />}>
        <Component />
      </Suspense>
    </ErrorBoundary>
  )
}

export const router = createBrowserRouter([
  {
    path: ROUTES.ROOT,
    element: <AppShell />,
    children: [
      { index: true,           element: <Navigate to={ROUTES.FEED} replace /> },
      { path: ROUTES.FEED,    element: withSuspense(FeedPage) },
      { path: ROUTES.PARKS,   element: withSuspense(ParksPage) },
      { path: ROUTES.WALKS,   element: withSuspense(WalksPage) },
      { path: ROUTES.PROFILE, element: withSuspense(ProfilePage) },
      // Catch-all — renders inside the shell so nav is still accessible
      { path: '*',             element: <NotFoundPage /> },
    ],
  },
])
