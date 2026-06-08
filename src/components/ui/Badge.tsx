import { cn } from '@/lib/utils/cn'

type BadgeVariant = 'primary' | 'secondary' | 'tertiary' | 'surface' | 'error'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  primary:   'bg-terra-primary-fixed text-terra-on-primary-container',
  secondary: 'bg-terra-secondary-container text-terra-on-secondary-container',
  tertiary:  'bg-terra-tertiary-fixed text-terra-on-tertiary-container',
  surface:   'bg-terra-surface-container-high text-terra-on-surface-variant',
  error:     'bg-terra-error-container text-terra-on-error-container',
}

export function Badge({ children, variant = 'surface', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium font-body',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
