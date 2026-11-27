import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button, Input, Card } from '@/components/ui'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { AUTH_VALIDATION_RULES } from '@/features/auth/constants'
import { USER_ACCOUNT_MESSAGES } from '../constants'
import toast from 'react-hot-toast'

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password required'),
    newPassword: z
      .string()
      .min(AUTH_VALIDATION_RULES.MIN_PASSWORD_LENGTH, `Password must be at least ${AUTH_VALIDATION_RULES.MIN_PASSWORD_LENGTH} characters`)
      .max(AUTH_VALIDATION_RULES.MAX_PASSWORD_LENGTH, `Password must not exceed ${AUTH_VALIDATION_RULES.MAX_PASSWORD_LENGTH} characters`),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })

type ChangePasswordFormData = z.infer<typeof changePasswordSchema>

const PasswordSection = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
  })

  const onSubmit = async () => {
    setIsLoading(true)
    try {
      // Call API to change password
      // await userService.changePassword(data)

      toast.success(USER_ACCOUNT_MESSAGES.PASSWORD_CHANGED)
      reset()
    } catch {
      toast.error(USER_ACCOUNT_MESSAGES.PASSWORD_CHANGE_FAILED)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      {/* Header */}
      <h2 className="text-xl font-semibold text-primary mb-6">
        Change Password
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
        {/* Current Password */}
        <div className="relative">
          <Input
            id="currentPassword"
            label="Current Password"
            required
            type={showCurrentPassword ? 'text' : 'password'}
            error={errors.currentPassword?.message}
            placeholder="••••••••"
            {...register('currentPassword')}
          />
          <button
            type="button"
            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
            className="absolute right-3 top-10 text-tertiary hover:text-secondary transition-colors"
            aria-label={showCurrentPassword ? 'Hide current password' : 'Show current password'}
          >
            {showCurrentPassword ? (
              <EyeOff className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Eye className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* New Password */}
        <div className="relative">
          <Input
            id="newPassword"
            label="New Password"
            required
            type={showNewPassword ? 'text' : 'password'}
            error={errors.newPassword?.message}
            placeholder="••••••••"
            {...register('newPassword')}
          />
          <button
            type="button"
            onClick={() => setShowNewPassword(!showNewPassword)}
            className="absolute right-3 top-10 text-tertiary hover:text-secondary transition-colors"
            aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
          >
            {showNewPassword ? (
              <EyeOff className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Eye className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <Input
            id="confirmPassword"
            label="Confirm Password"
            required
            type={showConfirmPassword ? 'text' : 'password'}
            error={errors.confirmPassword?.message}
            placeholder="••••••••"
            {...register('confirmPassword')}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-10 text-tertiary hover:text-secondary transition-colors"
            aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
          >
            {showConfirmPassword ? (
              <EyeOff className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Eye className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          isLoading={isSubmitting || isLoading}
          disabled={isSubmitting || isLoading}
          className="w-full"
        >
          Change Password
        </Button>
      </form>
    </Card>
  )
}

export default PasswordSection
