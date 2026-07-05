import React from 'react'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const titleSizes = {
  sm: 'text-sm font-semibold',
  md: 'text-lg font-semibold',
  lg: 'text-xl font-semibold',
}

const descSizes = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
}

export function SectionHeader({
  title,
  description,
  action,
  className,
  size = 'md',
}: SectionHeaderProps) {
  return (
    <div className={cn('flex items-start justify-between gap-4', className)}>
      <div className="min-w-0">
        <h2 className={cn(
          'text-ink-900 dark:text-ink-100 tracking-tight',
          titleSizes[size]
        )}>
          {title}
        </h2>
        {description && (
          <p className={cn(
            'mt-1 text-ink-500 dark:text-ink-400',
            descSizes[size]
          )}>
            {description}
          </p>
        )}
      </div>
      {action && (
        <div className="shrink-0">{action}</div>
      )}
    </div>
  )
}