// src/features/auth/components/LoginForm.tsx

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Button, Input } from '@/components/ui'
import { ROUTES } from '@/routes/constants'

// ✅ Import from auth utils
import { loginSchema, type LoginFormData } from '../utils'
import { DEMO_CREDENTIALS, AUTH_MESSAGES } from '../constants'

import type { LoginCredentials } from '../types/auth.types'

interface LoginFormProps {
  onSubmit: (data: LoginCredentials) => Promise<void>
  isLoading?: boolean
}

const LoginForm = ({ onSubmit, isLoading }: LoginFormProps) => {
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: false },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Demo Account Info */}
      <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
        <p className="text-sm text-blue-900 dark:text-blue-200">
          <strong>{AUTH_MESSAGES.DEMO_ACCOUNT}</strong>
          <br />
          Email: {DEMO_CREDENTIALS.email}
          <br />
          Password: {DEMO_CREDENTIALS.password}
        </p>
      </div>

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

      {/* Password */}
      <div className="relative">
        <Input
          id="password"
          label="Password"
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

      {/* Remember Me & Forgot Password */}
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            {...register('rememberMe')}
            className="h-4 w-4 text-blue-600 dark:text-blue-500 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-secondary">{AUTH_MESSAGES.REMEMBER_ME}</span>
        </label>
        <Link to={ROUTES.FORGOT_PASSWORD} className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
          {AUTH_MESSAGES.FORGOT_PASSWORD}
        </Link>
      </div>

      {/* Submit Button */}
      <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isLoading}>
        {isLoading ? 'Logging in...' : 'Log In'}
      </Button>

      {/* Sign Up Link */}
      <p className="text-center text-sm text-tertiary">
        {AUTH_MESSAGES.NO_ACCOUNT}{' '}
        <Link to={ROUTES.SIGNUP} className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
          {AUTH_MESSAGES.SIGN_UP}
        </Link>
      </p>
    </form>
  )
}

export default LoginForm