// src/features/auth/components/ResetPasswordForm.tsx

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { Button, Input } from '@/components/ui'
import { resetPasswordSchema, type ResetPasswordFormData } from '../utils'
import { AUTH_MESSAGES } from '../constants'

interface ResetPasswordFormProps {
  onSubmit: (password: string) => Promise<void>
  isLoading?: boolean
}

const ResetPasswordForm = ({ onSubmit, isLoading }: ResetPasswordFormProps) => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  })

  const handleFormSubmit = async (data: ResetPasswordFormData) => {
    await onSubmit(data.password)
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      {/* New Password */}
      <div className="relative">
        <Input
          id="password"
          label="New Password"
          type={showPassword ? 'text' : 'password'}
          required
          placeholder="••••••••"
          error={errors.password?.message}
          className="pr-10"
          {...register('password')}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-10 text-tertiary hover:text-secondary transition-colors"
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? (
            <EyeOff className="h-5 w-5" />
          ) : (
            <Eye className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Confirm Password */}
      <div className="relative">
        <Input
          id="passwordConfirmation"
          label="Confirm New Password"
          type={showConfirmPassword ? 'text' : 'password'}
          required
          placeholder="••••••••"
          error={errors.passwordConfirmation?.message}
          className="pr-10"
          {...register('passwordConfirmation')}
        />
        <button
          type="button"
          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          className="absolute right-3 top-10 text-tertiary hover:text-secondary transition-colors"
          aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
        >
          {showConfirmPassword ? (
            <EyeOff className="h-5 w-5" />
          ) : (
            <Eye className="h-5 w-5" />
          )}
        </button>
      </div>

      <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isLoading}>
        {isLoading ? AUTH_MESSAGES.RESETTING : AUTH_MESSAGES.RESET_PASSWORD}
      </Button>
    </form>
  )
}

export default ResetPasswordForm