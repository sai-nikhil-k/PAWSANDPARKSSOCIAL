import { cn } from '@/lib/utils/cn'

interface ChipProps {
  label: string
  icon?: React.ReactNode
  selected?: boolean
  disabled?: boolean
  onClick?: () => void
  className?: string
}

export function Chip({ label, icon, selected, disabled, onClick, className }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium',
        'border transition-colors focus-ring',
        selected
          ? 'bg-terra-primary text-terra-on-primary border-transparent'
          : 'bg-terra-surface-container-lowest text-terra-on-surface-variant border-terra-outline-variant hover:bg-terra-surface-container',
        disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        className,
      )}
    >
      {icon}
      {label}
    </button>
  )
}
