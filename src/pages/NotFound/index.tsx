import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import { Button } from '@/components/ui'
import { ROUTES } from '@/router/routes'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-4 text-center">
      <span className="text-6xl select-none" aria-hidden>
        🐾
      </span>
      <div>
        <h1 className="font-headline text-2xl font-semibold text-terra-on-surface mb-2">
          Lost on the trail?
        </h1>
        <p className="text-sm text-terra-on-surface-variant max-w-xs mx-auto leading-relaxed">
          This page doesn't exist. The path may have moved or was never here.
        </p>
      </div>
      <Link to={ROUTES.FEED}>
        <Button variant="primary" iconLeft={<Home className="h-4 w-4" />}>
          Back to Feed
        </Button>
      </Link>
    </div>
  )
}
