import type { Dog } from '@/models'
import { Card, AppImage } from '@/components/ui'
import { PLACEHOLDER_DOG } from '@/lib/constants/placeholders'
import { cn } from '@/lib/utils/cn'

interface DogProfileCardProps {
  dog: Dog
  className?: string
}

const personalityColors: Record<string, string> = {
  Active:     'bg-terra-primary-fixed text-terra-on-primary-container',
  Napper:     'bg-terra-surface-container-high text-terra-on-surface-variant',
  Playful:    'bg-terra-tertiary-fixed text-terra-on-tertiary-container',
  Shy:        'bg-terra-secondary-container text-terra-on-secondary-container',
  Social:     'bg-terra-primary-fixed text-terra-on-primary-container',
  Calm:       'bg-terra-surface-container-high text-terra-on-surface-variant',
  Energetic:  'bg-terra-tertiary-fixed text-terra-on-tertiary-container',
  Protective: 'bg-terra-secondary-container text-terra-on-secondary-container',
}

export function DogProfileCard({ dog, className }: DogProfileCardProps) {
  return (
    <Card className={cn('flex items-center gap-4', className)}>
      <AppImage
        src={dog.avatarUrl}
        alt={dog.name}
        fallbackSrc={PLACEHOLDER_DOG}
        className="h-16 w-16 rounded-terra object-cover shrink-0"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-terra-on-surface">{dog.name}</span>
          <span
            className={cn(
              'inline-flex px-2 py-0.5 rounded-full text-xs font-medium',
              personalityColors[dog.personalityTag] ?? 'bg-terra-surface-container text-terra-on-surface-variant',
            )}
          >
            {dog.personalityTag}
          </span>
        </div>
        <p className="text-sm text-terra-on-surface-variant mt-0.5">
          {dog.breed} · {dog.age}
        </p>
      </div>
    </Card>
  )
}
