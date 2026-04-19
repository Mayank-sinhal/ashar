import { cn } from '@/lib/utils'

/**
 * Responsive max-width container for page content.
 *
 * @param {object} props
 * @param {'sm'|'md'|'lg'|'xl'|'2xl'|'full'} props.maxWidth
 */
const maxWidths = {
  sm: 'max-w-2xl',
  md: 'max-w-4xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  '2xl': 'max-w-screen-2xl',
  full: 'max-w-full',
}

export default function Container({
  className,
  maxWidth = 'xl',
  children,
  ...props
}) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-8',
        maxWidths[maxWidth],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
