import { cn } from '@/lib/utils/cn'

type AchievementIcon = 'medal' | 'leaf' | 'star'

interface AchievementBadgeProps {
  icon: AchievementIcon
  label: string
  className?: string
}

const iconMap: Record<AchievementIcon, string> = {
  medal: '🏅',
  leaf:  '🌿',
  star:  '⭐',
}

export function AchievementBadge({ icon, label, className }: AchievementBadgeProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-1.5 px-4 py-3 rounded-terra',
        'bg-terra-tertiary-fixed/30 border border-terra-tertiary-container/30',
        className,
      )}
    >
      <span className="text-2xl" aria-hidden>
        {iconMap[icon]}
      </span>
      <span className="text-xs font-medium text-terra-on-surface-variant text-center leading-tight">
        {label}
      </span>
    </div>
  )
}
