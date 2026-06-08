import { useEffect, useState } from 'react'

interface AppImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  /** Image URL to display. Undefined or empty falls through to fallbackSrc. */
  src: string | undefined
  /** Required accessible description of the image content. Pass "" for decorative images. */
  alt: string
  /** Shown when src fails to load, or when src is undefined. */
  fallbackSrc?: string
}

/**
 * Drop-in replacement for <img> with automatic fallback support.
 *
 * Behaviour:
 *   1. Tries `src` first.
 *   2. On load failure, switches to `fallbackSrc` (if provided).
 *   3. If both fail (or src is undefined with no fallback), renders nothing.
 *
 * Defaults `loading` to "lazy" — pass loading="eager" for above-the-fold images.
 */
export function AppImage({
  src,
  alt,
  fallbackSrc,
  loading = 'lazy',
  onError,
  ...rest
}: AppImageProps) {
  const [imgSrc, setImgSrc] = useState<string | undefined>(src ?? fallbackSrc)

  // Sync when the parent's src prop changes (e.g. after async data loads).
  useEffect(() => {
    setImgSrc(src ?? fallbackSrc)
  }, [src]) // eslint-disable-line react-hooks/exhaustive-deps

  function handleError(e: React.SyntheticEvent<HTMLImageElement>) {
    // Always notify the parent first (e.g. Avatar uses this to show initials).
    onError?.(e)
    // Then attempt the fallback if we haven't already.
    if (imgSrc !== fallbackSrc && fallbackSrc) {
      setImgSrc(fallbackSrc)
    }
  }

  if (!imgSrc) return null

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      onError={handleError}
      {...rest}
    />
  )
}
