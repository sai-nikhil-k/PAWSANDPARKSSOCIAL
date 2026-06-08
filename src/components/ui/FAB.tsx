import { cn } from '@/lib/utils/cn'

interface FABProps {
  icon: React.ReactNode
  label: string
  onClick?: () => void
  className?: string
}

/** Floating Action Button — terra primary, bottom-right. */
export function FAB({ icon, label, onClick, className }: FABProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'fixed bottom-20 right-4 md:bottom-6 md:right-6 z-30',
        'flex h-14 w-14 items-center justify-center',
        'rounded-full bg-terra-primary text-terra-on-primary',
        'shadow-terra-md transition-transform hover:scale-105 active:scale-95 focus-ring',
        className,
      )}
    >
      {icon}
    </button>
  )
}
