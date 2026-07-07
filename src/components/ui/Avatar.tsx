import { useState } from 'react'
import { cn } from '../../lib/utils'
import { getTrustRingGradient } from '../../lib/trust'

interface AvatarProps {
  src?: string
  fallback: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  ring?: boolean
  trustScore?: number
}

const sizes = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-11 w-11 text-sm',
  lg: 'h-16 w-16 text-xl',
  xl: 'h-20 w-20 text-2xl',
}

const ringPadding = {
  sm: 'p-[2px]',
  md: 'p-[2px]',
  lg: 'p-[3px]',
  xl: 'p-[3px]',
}

function AvatarContent({
  src,
  fallback,
  size,
  className,
  ring,
}: Pick<AvatarProps, 'src' | 'fallback' | 'size' | 'className' | 'ring'>) {
  const [imgError, setImgError] = useState(false)
  const ringClass = ring
    ? 'ring-2 ring-tg-button/40 ring-offset-2 ring-offset-tg-bg'
    : ''

  const showImage = Boolean(src?.startsWith('http')) && !imgError

  if (showImage) {
    return (
      <img
        src={src}
        alt=""
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={cn('rounded-full object-cover', sizes[size ?? 'md'], ringClass, className)}
      />
    )
  }

  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full font-bold text-tg-button-text',
        'bg-gradient-to-br from-brand-cyan to-emerald-600',
        sizes[size ?? 'md'],
        ringClass,
        className,
      )}
    >
      {fallback}
    </div>
  )
}

export function Avatar({
  src,
  fallback,
  size = 'md',
  className,
  ring = false,
  trustScore,
}: AvatarProps) {
  if (trustScore !== undefined) {
    return (
      <div
        className={cn('rounded-full', ringPadding[size], className)}
        style={{ background: getTrustRingGradient(trustScore) }}
      >
        <AvatarContent src={src} fallback={fallback} size={size} ring={false} />
      </div>
    )
  }

  return (
    <AvatarContent
      src={src}
      fallback={fallback}
      size={size}
      className={className}
      ring={ring}
    />
  )
}
