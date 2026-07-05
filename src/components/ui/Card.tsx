import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const cardVariants = {
  default: 'bg-white dark:bg-ink-900 shadow-card',
  elevated: 'bg-white dark:bg-ink-900 shadow-elevated',
  ghost: 'bg-transparent shadow-none',
  bordered: 'bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 shadow-soft',
  warm: 'bg-warm dark:bg-ink-950 shadow-card',
} as const

type CardVariant = keyof typeof cardVariants

interface CardProps {
  variant?: CardVariant
  padding?: 'none' | 'sm' | 'md' | 'lg'
  hoverable?: boolean
  className?: string
  children: React.ReactNode
  onClick?: () => void
}

const paddings = {
  none: '',
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-7',
}

export function Card({
  variant = 'default',
  padding = 'md',
  hoverable = false,
  className,
  children,
  onClick,
}: CardProps) {
  const baseStyles = cn(
    'rounded-[10px] transition-colors duration-150',
    cardVariants[variant],
    paddings[padding],
    (hoverable || onClick) && 'cursor-pointer',
    className
  )

  if (hoverable) {
    return (
      <motion.div
        className={baseStyles}
        whileHover={{ y: -2 }}
        transition={{ type: 'spring' as const, stiffness: 300, damping: 25 }}
        onClick={onClick}
        style={{ boxShadow: '0 2px 8px 0 rgba(0,0,0,0.06)' }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={baseStyles} onClick={onClick}>
      {children}
    </div>
  )
}

// Sub-components for composing card layouts
export function CardHeader({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('flex items-center justify-between mb-4', className)}>
      {children}
    </div>
  )
}

export function CardTitle({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <h3 className={cn('text-base font-semibold text-ink-900 dark:text-ink-100', className)}>
      {children}
    </h3>
  )
}

export function CardDescription({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <p className={cn('text-sm text-ink-500 dark:text-ink-400', className)}>
      {children}
    </p>
  )
}

export function CardContent({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('', className)}>
      {children}
    </div>
  )
}

export function CardFooter({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('flex items-center justify-end gap-3 mt-4 pt-4 border-t border-ink-100 dark:border-ink-800', className)}>
      {children}
    </div>
  )
}