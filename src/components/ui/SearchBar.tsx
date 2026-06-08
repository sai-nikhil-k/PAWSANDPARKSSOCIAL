import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  id?: string
  'aria-label'?: string
  className?: string
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search…',
  id,
  'aria-label': ariaLabel,
  className,
}: SearchBarProps) {
  return (
    <div className={cn('relative', className)}>
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-terra-on-surface-variant pointer-events-none" aria-hidden />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        className={cn(
          'w-full rounded-terra bg-terra-surface-container py-2.5 pl-9 text-sm',
          'text-terra-on-surface placeholder:text-terra-on-surface-variant',
          'border border-terra-outline-variant transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-terra-primary/50 focus:border-transparent',
          value ? 'pr-9' : 'pr-4',
        )}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-terra-on-surface-variant hover:text-terra-on-surface transition-colors focus-ring"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
