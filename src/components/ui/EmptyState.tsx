import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = {
  sm: 'py-8',
  md: 'py-12',
  lg: 'py-20',
}

const iconSizes = {
  sm: 'h-8 w-8',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
}

const titleSizes = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
  size = 'md',
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'flex flex-col items-center justify-center text-center',
        sizeClasses[size],
        className
      )}
    >
      {/* Icon/Illustration area */}
      {icon ? (
        <div className="mb-4 text-ink-300 dark:text-ink-600">{icon}</div>
      ) : (
        <div className="mb-4 w-16 h-16 rounded-[16px] bg-brand-50 dark:bg-brand-950 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-brand-400 dark:text-brand-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
            />
          </svg>
        </div>
      )}

      {/* Content */}
      <h3 className={cn(
        'font-semibold text-ink-900 dark:text-ink-100',
        titleSizes[size]
      )}>
        {title}
      </h3>
      {description && (
        <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-400 max-w-sm">
          {description}
        </p>
      )}

      {/* CTA */}
      {action && (
        <div className="mt-5">
          {action}
        </div>
      )}
    </motion.div>
  )
}