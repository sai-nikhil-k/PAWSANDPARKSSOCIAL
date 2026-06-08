import { useEffect, useRef, useState } from 'react'
import { PawPrint, X } from 'lucide-react'
import { useUIStore } from '@/store'
import { useAddDog } from '@/hooks/useProfile'
import { AppImage, Button } from '@/components/ui'
import { PLACEHOLDER_DOG } from '@/lib/constants/placeholders'
import { cn } from '@/lib/utils/cn'
import type { PersonalityTag } from '@/models'

const PERSONALITY_TAGS: PersonalityTag[] = [
  'Active', 'Napper', 'Playful', 'Shy', 'Social', 'Calm', 'Energetic', 'Protective',
]

const inputClass = cn(
  'w-full rounded-terra bg-terra-surface-container px-3 py-2 text-sm',
  'border border-terra-outline-variant',
  'text-terra-on-surface placeholder:text-terra-on-surface-variant',
  'focus:outline-none focus:ring-2 focus:ring-terra-primary/50 focus:border-transparent',
)

const labelClass = 'text-xs font-medium text-terra-on-surface-variant uppercase tracking-wide'

interface AddDogModalProps {
  isOpen: boolean
  onClose: () => void
  userId: string
}

export function AddDogModal({ isOpen, onClose, userId }: AddDogModalProps) {
  const { showToast } = useUIStore()
  const { mutate: addDog, isPending } = useAddDog(userId)

  const [name, setName]                   = useState('')
  const [breed, setBreed]                 = useState('')
  const [age, setAge]                     = useState('')
  const [personalityTag, setPersonality]  = useState<PersonalityTag>('Active')
  const [avatarUrl, setAvatarUrl]         = useState('')

  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => nameRef.current?.focus(), 50)
    } else {
      setName('')
      setBreed('')
      setAge('')
      setPersonality('Active')
      setAvatarUrl('')
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isPending) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, isPending, onClose])

  if (!isOpen) return null

  const canSubmit = name.trim() && breed.trim() && age.trim() && !isPending

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) return
    addDog(
      {
        ownerId: userId,
        name: name.trim(),
        breed: breed.trim(),
        age: age.trim(),
        personalityTag,
        avatarUrl: avatarUrl.trim() || PLACEHOLDER_DOG,
      },
      {
        onSuccess: () => {
          onClose()
          showToast(`${name.trim()} added to your pack!`, 'success')
        },
        onError: () => {
          showToast('Failed to add dog. Please try again.', 'error')
        },
      },
    )
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-terra-inverse-surface/40 backdrop-blur-sm"
      onClick={() => { if (!isPending) onClose() }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-dog-title"
        className="w-full max-w-md bg-terra-surface-container-lowest rounded-terra shadow-terra-md animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-terra-outline-variant/30">
          <h2
            id="add-dog-title"
            className="font-headline text-base font-semibold text-terra-on-surface flex items-center gap-2"
          >
            <PawPrint className="h-4 w-4 text-terra-primary" aria-hidden />
            Add Dog
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            aria-label="Close"
            className="rounded-terra p-1.5 text-terra-on-surface-variant hover:bg-terra-surface-container transition-colors focus-ring disabled:opacity-40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="px-5 py-4 space-y-4">
            {/* Photo preview + URL */}
            <div className="flex items-start gap-4">
              <AppImage
                src={avatarUrl || PLACEHOLDER_DOG}
                alt="Dog photo preview"
                fallbackSrc={PLACEHOLDER_DOG}
                className="h-20 w-20 rounded-terra object-cover shrink-0 bg-terra-surface-container"
              />
              <div className="flex-1 space-y-1.5">
                <label htmlFor="dog-avatar-url" className={labelClass}>
                  Photo URL <span className="normal-case font-normal">(optional)</span>
                </label>
                <input
                  id="dog-avatar-url"
                  type="url"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  placeholder="https://…"
                  className={inputClass}
                />
                <p className="text-xs text-terra-on-surface-variant">
                  Leave blank to use a placeholder.
                </p>
              </div>
            </div>

            {/* Name */}
            <div className="space-y-1.5">
              <label htmlFor="dog-name" className={labelClass}>
                Name <span aria-hidden className="text-terra-error">*</span>
              </label>
              <input
                id="dog-name"
                ref={nameRef}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Buddy"
                required
                className={inputClass}
              />
            </div>

            {/* Breed */}
            <div className="space-y-1.5">
              <label htmlFor="dog-breed" className={labelClass}>
                Breed <span aria-hidden className="text-terra-error">*</span>
              </label>
              <input
                id="dog-breed"
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                placeholder="e.g. Golden Retriever"
                required
                className={inputClass}
              />
            </div>

            {/* Age + Personality — 2-col */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="dog-age" className={labelClass}>
                  Age <span aria-hidden className="text-terra-error">*</span>
                </label>
                <input
                  id="dog-age"
                  type="text"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 2 years"
                  required
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="dog-personality" className={labelClass}>
                  Personality
                </label>
                <select
                  id="dog-personality"
                  value={personalityTag}
                  onChange={(e) => setPersonality(e.target.value as PersonalityTag)}
                  className={cn(inputClass, 'cursor-pointer')}
                >
                  {PERSONALITY_TAGS.map((tag) => (
                    <option key={tag} value={tag}>{tag}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-terra-outline-variant/30">
            <Button type="button" variant="ghost" onClick={onClose} disabled={isPending}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={!canSubmit}
              loading={isPending}
            >
              Add Dog
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
