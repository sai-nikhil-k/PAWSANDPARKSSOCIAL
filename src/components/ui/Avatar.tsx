import { useState } from 'react'
import { cn } from '@/lib/utils/cn'
import { AppImage } from './AppImage'

type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

interface AvatarProps {
  src?: string
  alt: string
  size?: Size
  className?: string
}

const sizeClasses: Record<Size, string> = {
  xs: 'h-6  w-6  text-xs',
  sm: 'h-8  w-8  text-sm',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-20 w-20 text-xl',
}

export function Avatar({ src, alt, size = 'md', className }: AvatarProps) {
  const [imgFailed, setImgFailed] = useState(false)

  const initials = alt
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full',
        'bg-terra-primary-fixed font-body font-semibold text-terra-on-primary-container',
        'overflow-hidden select-none',
        sizeClasses[size],
        className,
      )}
    >
      {src && !imgFailed ? (
        <AppImage
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </span>
  )
}
