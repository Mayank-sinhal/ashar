import { forwardRef, useId } from 'react'
import { cn } from '@/lib/utils'

/**
 * Styled input with label, helper text, and error state.
 *
 * @param {object} props
 * @param {string} props.label
 * @param {string} props.error
 * @param {string} props.helperText
 */
const Input = forwardRef(
  ({ className, label, error, helperText, id: externalId, ...props }, ref) => {
    const generatedId = useId()
    const id = externalId || generatedId

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={id}
            className="text-sm font-medium text-surface-700 dark:text-surface-300"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            'w-full px-4 py-2.5 rounded-lg text-sm',
            'bg-white border border-surface-300',
            'dark:bg-surface-800 dark:border-surface-700 dark:text-surface-100',
            'placeholder:text-surface-400 dark:placeholder:text-surface-500',
            'transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500',
            'dark:focus:ring-primary-400/40 dark:focus:border-primary-400',
            error &&
              'border-error focus:ring-error/40 focus:border-error',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            className
          )}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={
            error ? `${id}-error` : helperText ? `${id}-helper` : undefined
          }
          {...props}
        />
        {error && (
          <p id={`${id}-error`} className="text-xs text-error" role="alert">
            {error}
          </p>
        )}
        {!error && helperText && (
          <p
            id={`${id}-helper`}
            className="text-xs text-surface-500 dark:text-surface-400"
          >
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
export default Input
