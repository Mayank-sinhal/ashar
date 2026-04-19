import { cn } from '@/lib/utils'

/**
 * Flexible card component with optional header, body, and footer sections.
 */
export function Card({ className, children, hover = false, ...props }) {
  return (
    <div
      className={cn(
        'rounded-xl border border-surface-200 bg-white',
        'dark:border-surface-800 dark:bg-surface-900',
        'shadow-sm',
        'transition-all duration-300 ease-out',
        hover && 'hover:shadow-lg hover:-translate-y-1 cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div
      className={cn('px-6 pt-6 pb-2', className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardBody({ className, children, ...props }) {
  return (
    <div
      className={cn('px-6 py-4', className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardFooter({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'px-6 pb-6 pt-2',
        'border-t border-surface-100 dark:border-surface-800',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
