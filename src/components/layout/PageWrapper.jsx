import { cn } from '@/lib/utils'

/**
 * Consistent page wrapper with entry animation and min-height.
 */
export default function PageWrapper({ className, children, ...props }) {
  return (
    <main
      className={cn(
        'flex-1 animate-fade-in',
        className
      )}
      {...props}
    >
      {children}
    </main>
  )
}
