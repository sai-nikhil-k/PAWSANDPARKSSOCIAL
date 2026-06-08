import { Image, MapPin, Send } from 'lucide-react'
import { Avatar, Button, Card } from '@/components/ui'
import { useAuthStore } from '@/store'

interface PostComposerProps {
  onExpand?: () => void
}

/**
 * Collapsed composer row shown at the top of the Feed.
 * Clicking the prompt text (or any icon) triggers onExpand
 * to open the full composer modal.
 */
export function PostComposer({ onExpand }: PostComposerProps) {
  const user = useAuthStore((s) => s.user)

  return (
    <Card className="flex items-center gap-3">
      {user && (
        <Avatar src={user.avatarUrl} alt={user.displayName} size="sm" className="shrink-0" />
      )}

      <button
        type="button"
        onClick={onExpand}
        className="flex-1 text-left text-sm text-terra-on-surface-variant bg-terra-surface-container rounded-terra px-3 py-2 hover:bg-terra-surface-container-high transition-colors focus-ring"
      >
        Post an update…
      </button>

      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Attach photo"
          onClick={onExpand}
          className="p-2 rounded-terra text-terra-on-surface-variant hover:text-terra-primary hover:bg-terra-primary/8 transition-colors focus-ring"
        >
          <Image className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Tag a park"
          onClick={onExpand}
          className="p-2 rounded-terra text-terra-on-surface-variant hover:text-terra-primary hover:bg-terra-primary/8 transition-colors focus-ring"
        >
          <MapPin className="h-4 w-4" />
        </button>
        <Button size="sm" variant="primary" onClick={onExpand} iconLeft={<Send className="h-3.5 w-3.5" />}>
          Post
        </Button>
      </div>
    </Card>
  )
}
