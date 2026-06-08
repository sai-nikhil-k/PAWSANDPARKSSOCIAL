import { Component, type ReactNode, type ErrorInfo } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui'

interface Props {
  children: ReactNode
  /** Custom fallback UI. Receives the error and a reset function. */
  fallback?: (error: Error | null, reset: () => void) => ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Replace with Sentry.captureException(error, { extra: info }) in production
    console.error('[ErrorBoundary]', error.message, info.componentStack)
  }

  reset = () => this.setState({ hasError: false, error: null })

  render() {
    if (!this.state.hasError) return this.props.children

    if (this.props.fallback) {
      return this.props.fallback(this.state.error, this.reset)
    }

    return <DefaultErrorFallback error={this.state.error} onReset={this.reset} />
  }
}

function DefaultErrorFallback({
  error,
  onReset,
}: {
  error: Error | null
  onReset: () => void
}) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <AlertTriangle className="h-12 w-12 text-terra-error" aria-hidden />
      <div>
        <h2 className="font-headline text-xl font-semibold text-terra-on-surface mb-1">
          Something went wrong
        </h2>
        <p className="text-sm text-terra-on-surface-variant max-w-sm mx-auto">
          {error?.message ?? 'An unexpected error occurred. Try refreshing the page.'}
        </p>
      </div>
      <Button
        variant="secondary"
        onClick={onReset}
        iconLeft={<RefreshCw className="h-4 w-4" />}
      >
        Try again
      </Button>
    </div>
  )
}
