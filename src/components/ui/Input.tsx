// src/components/ui/Input.tsx

import type { InputHTMLAttributes, Ref } from 'react'
import { AlertCircle } from 'lucide-react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string
  label?: string
  helperText?: string
  ref?: Ref<HTMLInputElement>
}

const Input = ({
  error,
  label,
  helperText,
  className = '',
  id,
  ref,
  required,
  ...props
}: InputProps) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
  const errorId = error ? `${inputId}-error` : undefined
  const helperId = helperText ? `${inputId}-helper` : undefined

  const inputClass = error ? 'input-error' : 'input'
  const combinedClassName = `${inputClass} ${className}`.trim()

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="form-label">
          {label}
          {required && (
            <span className="text-red-600 dark:text-red-500 ml-1" aria-label="required">
              *
            </span>
          )}
        </label>
      )}

      <input
        ref={ref}
        id={inputId}
        className={combinedClassName}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : helperId}
        aria-required={required}
        required={required}
        {...props}
      />

      {helperText && !error && (
        <p id={helperId} className="mt-1 text-sm text-tertiary">
          {helperText}
        </p>
      )}

      {error && (
        <div
          id={errorId}
          className="input-text-error"
          role="alert"
        >
          <AlertCircle className="h-4 w-4" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </div>
  )
}

export default Input