import { Link } from 'react-router-dom'
import { ArrowLeft, Mail } from 'lucide-react'
import { Card } from '@/components/ui'
import { useAuth } from '@/features/auth'
import { ForgotPasswordForm } from '@/features/auth/components'
import type { PasswordResetRequest } from '@/features/auth/types/auth.types'

const ForgotPasswordPage = () => {
  const { requestPasswordReset, isLoading } = useAuth()

  const handleSubmit = async (data: PasswordResetRequest) => {
    await requestPasswordReset(data)
  }

  return (
    <div className="min-h-screen page-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full mb-4">
            <Mail className="h-8 w-8 text-blue-600 dark:text-blue-500" />
          </div>
          <h1 className="text-primary mb-2">Forgot Password?</h1>
          <p className="text-tertiary">
            No worries! Enter your email and we'll send you reset instructions.
          </p>
        </div>

        {/* Form */}
        <Card>
          <ForgotPasswordForm onSubmit={handleSubmit} isLoading={isLoading} />

          {/* Back to Login */}
          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to login
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ForgotPasswordPage
