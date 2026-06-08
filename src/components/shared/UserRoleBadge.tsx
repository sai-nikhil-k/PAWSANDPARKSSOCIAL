import type { UserRole } from '@/models'
import { Badge } from '@/components/ui'

interface UserRoleBadgeProps {
  role: UserRole
  className?: string
}

const roleVariant: Record<UserRole, 'primary' | 'secondary' | 'tertiary' | 'surface'> = {
  'Local Walker':    'surface',
  'Park Regular':    'primary',
  'Trail Blazer':    'secondary',
  'Community Guide': 'tertiary',
}

export function UserRoleBadge({ role, className }: UserRoleBadgeProps) {
  return (
    <Badge variant={roleVariant[role] ?? 'surface'} className={className}>
      {role}
    </Badge>
  )
}
