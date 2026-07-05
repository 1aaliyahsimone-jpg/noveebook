import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface DropdownItem {
  label: string
  value: string
  icon?: React.ReactNode
  destructive?: boolean
  disabled?: boolean
  divider?: boolean
  onClick?: () => void
}

interface DropdownMenuProps {
  trigger: React.ReactNode
  items: DropdownItem[]
  align?: 'start' | 'end'
  className?: string
  menuClassName?: string
}

export function DropdownMenu({
  trigger,
  items,
  align = 'end',
  className,
  menuClassName,
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }

    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }

    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  return (
    <div ref={ref} className={cn('relative inline-block', className)}>
      {/* Trigger */}
      <div
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setOpen(!open)
          }
        }}
        role="button"
        tabIndex={0}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {trigger}
      </div>

      {/* Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.12, ease: 'easeOut' }}
            className={cn(
              'absolute z-50 mt-1.5 min-w-[180px]',
              'rounded-[10px] bg-white dark:bg-ink-900',
              'shadow-elevated border border-ink-200/50 dark:border-ink-700/50',
              'py-1',
              align === 'end' ? 'right-0' : 'left-0',
              menuClassName
            )}
            role="menu"
          >
            {items.map((item, i) => (
              <React.Fragment key={item.value}>
                {item.divider && i > 0 && (
                  <div className="my-1 border-t border-ink-100 dark:border-ink-800" />
                )}
                <button
                  className={cn(
                    'w-full flex items-center gap-2.5 px-3 py-2 text-sm text-left',
                    'transition-colors duration-100',
                    item.destructive
                      ? 'text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40'
                      : 'text-ink-700 hover:bg-ink-50 dark:text-ink-300 dark:hover:bg-ink-800',
                    item.disabled && 'opacity-40 cursor-not-allowed hover:bg-transparent dark:hover:bg-transparent',
                    'focus-visible:outline-none focus-visible:bg-ink-50 dark:focus-visible:bg-ink-800'
                  )}
                  onClick={() => {
                    if (!item.disabled) {
                      item.onClick?.()
                      setOpen(false)
                    }
                  }}
                  disabled={item.disabled}
                  role="menuitem"
                  tabIndex={-1}
                >
                  {item.icon && (
                    <span className="shrink-0 w-4 h-4 flex items-center justify-center">
                      {item.icon}
                    </span>
                  )}
                  <span className="truncate">{item.label}</span>
                </button>
              </React.Fragment>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}