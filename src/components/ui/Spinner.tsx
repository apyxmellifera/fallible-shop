import { Loader2 } from 'lucide-react'

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  color?: 'blue' | 'white' | 'gray'
  label?: string
}

const Spinner = ({ size = 'md', color = 'blue', label = 'Loading' }: SpinnerProps) => {
  const sizeStyles = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  }

  const colorStyles = {
    blue: 'text-blue-600 dark:text-blue-400',
    white: 'text-white dark:text-gray-50',
    gray: 'text-gray-600 dark:text-gray-400',
  }

  return (
    <div 
      className="flex items-center justify-center" 
      role="status" 
      aria-live="polite"
    >
      <Loader2
        className={`animate-spin ${sizeStyles[size]} ${colorStyles[color]}`}
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
    </div>
  )
}

export default Spinner