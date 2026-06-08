import { cn } from '@/lib/utils/cn'

interface CardProps {
  children: React.ReactNode
  className?: string
  /** Removes the default padding for cards that need edge-to-edge content. */
  noPadding?: boolean
  as?: React.ElementType
}

export function Card({ children, className, noPadding, as: Tag = 'div' }: CardProps) {
  return (
    <Tag
      className={cn(
        'bg-terra-surface-container-lowest rounded-terra card-shadow',
        !noPadding && 'p-5',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
