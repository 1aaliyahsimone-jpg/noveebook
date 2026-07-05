import React from 'react'
import { cn } from '@/lib/utils'

const sizes = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
} as const

interface AvatarProps {
  src?: string
  alt?: string
  fallback?: string
  size?: keyof typeof sizes
  className?: string
  status?: 'online' | 'offline' | 'away'
  statusClassName?: string
}

export function Avatar({
  src,
  alt = '',
  fallback,
  size = 'md',
  className,
  status,
  statusClassName,
}: AvatarProps) {
  const fallbackLetters = fallback
    ? fallback.slice(0, 2).toUpperCase()
    : alt
    ? alt.slice(0, 2).toUpperCase()
    : '??'

  const [imgError, setImgError] = React.useState(false)

  return (
    <div className={cn('relative inline-flex shrink-0', className)}>
      <div
        className={cn(
          'relative rounded-full overflow-hidden',
          'bg-brand-100 dark:bg-brand-900/40',
          'flex items-center justify-center text-brand-700 dark:text-brand-300',
          'font-semibold',
          sizes[size],
          src && !imgError ? '' : '',
          className?.includes('ring-') ? '' : ''
        )}
      >
        {src && !imgError ? (
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <span>{fallbackLetters}</span>
        )}
      </div>

      {/* Status indicator */}
      {status && (
        <span
          className={cn(
            'absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white dark:border-ink-900',
            status === 'online' && 'bg-emerald-500',
            status === 'offline' && 'bg-ink-300',
            status === 'away' && 'bg-amber-400',
            statusClassName
          )}
        />
      )}
    </div>
  )
}

// AvatarGroup component
interface AvatarGroupProps {
  avatars: { src?: string; alt?: string; fallback?: string }[]
  size?: keyof typeof sizes
  max?: number
  className?: string
}

export function AvatarGroup({
  avatars,
  size = 'sm',
  max = 4,
  className,
}: AvatarGroupProps) {
  const visibleAvatars = avatars.slice(0, max)
  const overflow = avatars.length - max

  return (
    <div className={cn('flex -space-x-2', className)}>
      {visibleAvatars.map((avatar, i) => (
        <div key={i} className="ring-2 ring-white dark:ring-ink-900 rounded-full">
          <Avatar {...avatar} size={size} />
        </div>
      ))}
      {overflow > 0 && (
        <div className="ring-2 ring-white dark:ring-ink-900 rounded-full flex items-center justify-center h-8 w-8 bg-ink-100 dark:bg-ink-800 text-xs font-medium text-ink-500 dark:text-ink-400">
          +{overflow}
        </div>
      )}
    </div>
  )
}