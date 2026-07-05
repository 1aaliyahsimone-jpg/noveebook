import React from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

const variants = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 shadow-button',
  secondary:
    'bg-ink-100 text-ink-800 hover:bg-ink-200 active:bg-ink-300 shadow-button',
  ghost:
    'bg-transparent text-ink-700 hover:bg-ink-100 active:bg-ink-200',
  destructive:
    'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-button',
  outline:
    'bg-transparent border border-ink-300 text-ink-700 hover:bg-ink-50 active:bg-ink-100',
} as const

const sizes = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
  xl: 'h-14 px-8 text-lg gap-3',
} as const

type ButtonVariant = keyof typeof variants
type ButtonSize = keyof typeof sizes

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'size'> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  children: React.ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <motion.button
      whileHover={isDisabled ? undefined : { scale: 1.01 }}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      disabled={isDisabled}
      className={cn(
        'relative inline-flex items-center justify-center font-medium rounded-[10px]',
        'transition-colors duration-150 ease-out',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
        'dark:focus-visible:ring-offset-ink-950',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        isDisabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        'dark:border-opacity-30',
        variant === 'primary' && 'dark:bg-brand-500 dark:hover:bg-brand-400',
        variant === 'secondary' && 'dark:bg-ink-800 dark:text-ink-200 dark:hover:bg-ink-700',
        variant === 'ghost' && 'dark:text-ink-300 dark:hover:bg-ink-800 dark:hover:text-ink-100',
        variant === 'outline' && 'dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800',
        className
      )}
      {...props}
    >
      {loading && (
        <Loader2 className="h-4 w-4 animate-spin" />
      )}
      {!loading && leftIcon && (
        <span className="shrink-0">{leftIcon}</span>
      )}
      <span className={cn(loading && 'opacity-0', 'truncate')}>
        {children}
      </span>
      {!loading && rightIcon && (
        <span className="shrink-0">{rightIcon}</span>
      )}
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="h-4 w-4 animate-spin" />
        </span>
      )}
    </motion.button>
  )
}