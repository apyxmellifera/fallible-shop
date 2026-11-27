import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react'
import { Loader2 } from 'lucide-react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'danger' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  fullWidth?: boolean
  ref?: Ref<HTMLButtonElement>
  ariaLabel?: string
}

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  disabled,
  className = '',
  ref,
  ariaLabel,
  ...props
}: ButtonProps) => {
  const variantClass = `btn-${variant}`
  const sizeClass = size !== 'md' ? `btn-${size}` : ''
  const widthClass = fullWidth ? 'w-full' : ''

  const combinedClassName = `${variantClass} ${sizeClass} ${widthClass} ${className}`.trim()

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      className={combinedClassName}
      aria-label={ariaLabel}
      aria-busy={isLoading}
      aria-disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <Loader2 
            className="animate-spin h-4 w-4" 
            aria-hidden="true" 
          />
          <span>Loading...</span>
        </span>
      ) : (
        children
      )}
    </button>
  )
}

export default Button