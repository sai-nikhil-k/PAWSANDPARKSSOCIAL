import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import { Calendar, Edit2, Footprints, PawPrint, Plus } from 'lucide-react'
import { useAuthStore, useUIStore } from '@/store'
import { useMyDogs } from '@/hooks/useProfile'
import { useUserPosts } from '@/hooks/usePosts'
import {
  AddDogModal,
  AchievementBadge,
  DogProfileCard,
  PostImageGrid,
  StatsWidget,
  UserRoleBadge,
} from '@/components/shared'
import { AppImage, Avatar, Button, Skeleton } from '@/components/ui'

// ── Achievement definitions ─────────────────────────────────────────
// Computed from walksCompleted — no separate API call needed.
type AchievementIcon = 'medal' | 'leaf' | 'star'

const ACHIEVEMENT_TIERS: Array<{ icon: AchievementIcon; label: string; threshold: number }> = [
  { icon: 'medal', label: 'First Steps',    threshold: 1   },
  { icon: 'leaf',  label: 'Trail Regular',  threshold: 50  },
  { icon: 'star',  label: 'Century Walker', threshold: 100 },
]

export default function ProfilePage() {
  const user          = useAuthStore((s) => s.user)
  const { showToast } = useUIStore()

  const [isAddDogOpen, setIsAddDogOpen] = useState(false)

  const userId = user?.id ?? ''

  const { data: dogs = [],      isLoading: isLoadingDogs  } = useMyDogs(userId)
  const { data: userPosts = [], isLoading: isLoadingPosts } = useUserPosts(userId)

  // Unauthenticated guard (pre-seeded in practice, but guarded for type safety)
  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3">
        <p className="text-sm text-terra-on-surface-variant">
          Please sign in to view your profile.
        </p>
      </div>
    )
  }

  const earnedAchievements = ACHIEVEMENT_TIERS.filter(
    (a) => user.walksCompleted >= a.threshold,
  )

  // "Mar 2021" — short enough to fit inside a StatsWidget card
  const memberSince = format(parseISO(user.joinedAt), 'MMM yyyy')

  return (
    <div className="flex flex-col pb-8">

      {/* ── Profile banner + avatar ───────────────────────────────── */}
      {/* -mx-4 / -mt-4 breaks out of AppShell's px-4 pt-4 padding   */}
      <div className="relative -mx-4 -mt-4 md:-mx-6 md:-mt-4">
        {user.bannerUrl ? (
          <AppImage
            src={user.bannerUrl}
            alt="Profile banner"
            loading="eager"
            className="w-full h-48 sm:h-64 object-cover"
          />
        ) : (
          <div className="w-full h-48 sm:h-64 bg-terra-primary-fixed" />
        )}

        {/* Avatar overlaps the banner's bottom edge by 50% of its height */}
        <div className="absolute bottom-0 left-6 translate-y-1/2">
          <Avatar
            src={user.avatarUrl}
            alt={user.displayName}
            size="xl"
            className="ring-4 ring-terra-surface-container-lowest shadow-terra-md"
          />
        </div>
      </div>

      {/* mt-14 clears the avatar overflow (xl avatar = h-20, half = 2.5rem + breathing room) */}
      <div className="mt-14 flex flex-col gap-1">

        {/* ── Name + actions ──────────────────────────────────────── */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-headline text-2xl font-semibold text-terra-on-surface truncate">
              {user.displayName}
            </h1>
            <p className="text-sm text-terra-on-surface-variant mt-0.5">
              @{user.username}
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            iconLeft={<Edit2 className="h-3.5 w-3.5" />}
            onClick={() => showToast('Edit profile coming soon', 'info')}
          >
            Edit
          </Button>
        </div>

        {/* Role badge */}
        <div className="mt-2">
          <UserRoleBadge role={user.role} />
        </div>

        {/* Tagline */}
        {user.tagline && (
          <p className="mt-2 text-sm font-medium text-terra-on-surface">
            {user.tagline}
          </p>
        )}

        {/* Bio */}
        {user.bio && (
          <p className="mt-1 text-sm text-terra-on-surface-variant leading-relaxed">
            {user.bio}
          </p>
        )}
      </div>

      {/* ── Stats ─────────────────────────────────────────────────── */}
      {/* Featured walk count — full-width horizontal card */}
      <div className="mt-6 flex items-center gap-4 bg-terra-primary rounded-terra px-5 py-4">
        <Footprints className="h-8 w-8 text-terra-on-primary shrink-0" aria-hidden />
        <div>
          <p className="text-3xl font-bold font-headline text-terra-on-primary leading-none">
            {user.walksCompleted}
          </p>
          <p className="text-sm font-medium uppercase tracking-wide text-terra-on-primary/80 mt-0.5">
            walks completed
          </p>
        </div>
      </div>

      {/* Secondary stats — 2-col */}
      <div className="mt-3 grid grid-cols-2 gap-3">
        <StatsWidget
          icon={<PawPrint className="h-5 w-5" />}
          value={isLoadingDogs ? '—' : dogs.length.toString()}
          label="Dogs"
        />
        <StatsWidget
          icon={<Calendar className="h-5 w-5" />}
          value={memberSince}
          label="Member Since"
        />
      </div>

      {/* ── Achievements ───────────────────────────────────────────── */}
      {earnedAchievements.length > 0 && (
        <section aria-label="Achievements" className="mt-8">
          <h2 className="font-headline text-lg font-semibold text-terra-on-surface mb-4">
            Achievements
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {earnedAchievements.map((a) => (
              <AchievementBadge key={a.label} icon={a.icon} label={a.label} />
            ))}
          </div>
        </section>
      )}

      {/* ── My Dogs ────────────────────────────────────────────────── */}
      <section aria-label="My dogs" className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-headline text-lg font-semibold text-terra-on-surface">
            My Dogs
          </h2>
          <Button
            variant="ghost"
            size="sm"
            iconLeft={<Plus className="h-3.5 w-3.5" />}
            onClick={() => setIsAddDogOpen(true)}
          >
            Add Dog
          </Button>
        </div>

        {/* Loading skeletons */}
        {isLoadingDogs && (
          <div className="flex flex-col gap-3" role="status" aria-label="Loading dogs">
            <Skeleton className="h-24 rounded-terra" />
            <Skeleton className="h-24 rounded-terra" />
          </div>
        )}

        {/* Dog list */}
        {!isLoadingDogs && dogs.length > 0 && (
          <ul className="flex flex-col gap-3 list-none m-0 p-0">
            {dogs.map((dog) => (
              <li key={dog.id}>
                <DogProfileCard dog={dog} />
              </li>
            ))}
          </ul>
        )}

        {/* Empty state */}
        {!isLoadingDogs && dogs.length === 0 && (
          <div className="flex flex-col items-center gap-4 py-10 text-center rounded-terra bg-terra-surface-container-low">
            <PawPrint className="h-8 w-8 text-terra-outline-variant" aria-hidden />
            <div className="space-y-1">
              <p className="font-medium text-terra-on-surface">No dogs added yet</p>
              <p className="text-sm text-terra-on-surface-variant">
                Add your companion to get started.
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              iconLeft={<Plus className="h-3.5 w-3.5" />}
              onClick={() => setIsAddDogOpen(true)}
            >
              Add Dog
            </Button>
          </div>
        )}
      </section>

      {/* ── Post photo gallery ─────────────────────────────────────── */}
      <section aria-label="Photo posts" className="mt-8">
        <h2 className="font-headline text-lg font-semibold text-terra-on-surface mb-4">
          Posts
        </h2>

        {/* Loading grid placeholder */}
        {isLoadingPosts && (
          <div
            className="grid grid-cols-3 gap-1 sm:gap-2"
            role="status"
            aria-label="Loading posts"
          >
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="aspect-square rounded-terra" />
            ))}
          </div>
        )}

        {/* PostImageGrid handles its own internal empty state */}
        {!isLoadingPosts && <PostImageGrid posts={userPosts} />}
      </section>

      <AddDogModal
        isOpen={isAddDogOpen}
        onClose={() => setIsAddDogOpen(false)}
        userId={userId}
      />
    </div>
  )
}
