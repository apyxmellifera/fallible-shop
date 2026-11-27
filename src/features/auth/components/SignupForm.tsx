// src/features/auth/components/SignupForm.tsx

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Button, Input } from '@/components/ui'
import { ROUTES } from '@/routes/constants'
import { Link } from 'react-router-dom'
import { signupSchema, type SignupFormData } from '../utils'
import { AUTH_MESSAGES } from '../constants'

import type { SignupData } from '../types/auth.types'

interface SignupFormProps {
  onSubmit: (data: SignupData) => Promise<void>
  isLoading?: boolean
}

const SignupForm = ({ onSubmit, isLoading }: SignupFormProps) => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* First Name */}
      <Input
        id="firstName"
        label={AUTH_MESSAGES.FIRST_NAME}
        type="text"
        required
        placeholder="John"
        error={errors.firstName?.message}
        {...register('firstName')}
      />

      {/* Last Name */}
      <Input
        id="lastName"
        label={AUTH_MESSAGES.LAST_NAME}
        type="text"
        required
        placeholder="Doe"
        error={errors.lastName?.message}
        {...register('lastName')}
      />

      {/* Email */}
      <Input
        id="email"
        label={AUTH_MESSAGES.EMAIL}
        type="email"
        required
        placeholder="you@example.com"
        error={errors.email?.message}
        {...register('email')}
      />

      {/* Password */}
      <div className="relative">
        <Input
          id="password"
          label={AUTH_MESSAGES.PASSWORD}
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
          label={AUTH_MESSAGES.CONFIRM_PASSWORD}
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

      {/* Agree to Terms */}
      <div>
        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            {...register('agreeToTerms')}
            className="checkbox-base h-3.5 w-3.5 mt-0.75!"
          />
          <span className="text-sm text-secondary">
            I agree to the Terms of Service and Privacy Policy
          </span>
        </label>
        {errors.agreeToTerms && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-500">{errors.agreeToTerms.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isLoading}>
        {isLoading ? 'Creating Account...' : 'Create Account'}
      </Button>

      {/* Sign In Link */}
      <p className="text-center text-sm text-tertiary">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
          Sign in
        </Link>
      </p>
    </form>
  )
}

export default SignupForm