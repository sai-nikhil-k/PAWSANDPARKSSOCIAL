import { useEffect } from 'react'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'
import { useUIStore } from '@/store'
import { cn } from '@/lib/utils/cn'

const AUTO_DISMISS_MS = 4000

const VARIANT_CONFIG = {
  success: {
    Icon: CheckCircle2,
    container: 'bg-terra-primary text-terra-on-primary',
  },
  error: {
    Icon: AlertCircle,
    container: 'bg-terra-error text-terra-on-error',
  },
  info: {
    Icon: Info,
    container: 'bg-terra-inverse-surface text-terra-inverse-on-surface',
  },
} as const

/**
 * Global toast renderer. Mount once inside AppShell.
 * State is driven by useUIStore — call showToast() from anywhere.
 */
export function Toaster() {
  const { toast, clearToast } = useUIStore()

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(clearToast, AUTO_DISMISS_MS)
    return () => clearTimeout(id)
  }, [toast, clearToast])

  if (!toast) return null

  const { Icon, container } = VARIANT_CONFIG[toast.type]

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={cn(
        // Position: above mobile nav on small screens, standard bottom-right on desktop
        'fixed bottom-24 right-4 z-[60] md:bottom-8',
        'flex items-center gap-3 px-4 py-3 rounded-terra shadow-terra-md',
        'max-w-[calc(100vw-2rem)] sm:max-w-xs',
        'text-sm font-medium animate-slide-up',
        container,
      )}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden />
      <span className="flex-1 leading-snug">{toast.message}</span>
      <button
        type="button"
        onClick={clearToast}
        aria-label="Dismiss notification"
        className="shrink-0 rounded p-0.5 opacity-75 hover:opacity-100 transition-opacity focus-ring"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
