import { Card } from '@/components/ui'
import { cn } from '@/lib/utils/cn'

interface StatsWidgetProps {
  icon: React.ReactNode
  value: string
  label: string
  className?: string
  featured?: boolean
}

export function StatsWidget({ icon, value, label, className, featured }: StatsWidgetProps) {
  return (
    <Card className={cn('flex flex-col items-center gap-2 text-center', featured && 'bg-terra-primary', className)}>
      <span className={featured ? 'text-terra-on-primary' : 'text-terra-primary'}>{icon}</span>
      <span className={cn('text-2xl font-bold font-headline', featured ? 'text-terra-on-primary' : 'text-terra-on-surface')}>
        {value}
      </span>
      <span className={cn('text-xs font-medium uppercase tracking-wide', featured ? 'text-terra-on-primary/80' : 'text-terra-on-surface-variant')}>
        {label}
      </span>
    </Card>
  )
}
