// src/features/auth/components/ForgotPasswordForm.tsx

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Input } from '@/components/ui'

// ✅ Import from utils
import { forgotPasswordSchema, type ForgotPasswordFormData } from '../utils'
import { AUTH_MESSAGES, AUTH_DESCRIPTIONS } from '../constants'

import type { PasswordResetRequest } from '../types/auth.types'

interface ForgotPasswordFormProps {
  onSubmit: (data: PasswordResetRequest) => Promise<void>
  isLoading?: boolean
}

const ForgotPasswordForm = ({ onSubmit, isLoading }: ForgotPasswordFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Email */}
      <Input
        id="email"
        label="Email Address"
        type="email"
        required
        placeholder="you@example.com"
        error={errors.email?.message}
        {...register('email')}
      />

      <p className="text-sm text-tertiary">
        {AUTH_DESCRIPTIONS.FORGOT_PASSWORD_HELP}
      </p>

      <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isLoading}>
        {isLoading ? AUTH_MESSAGES.SENDING : AUTH_MESSAGES.SEND_RESET_LINK}
      </Button>
    </form>
  )
}

export default ForgotPasswordForm