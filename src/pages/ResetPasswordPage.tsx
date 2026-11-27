import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { Lock, CheckCircle } from 'lucide-react'
import { Card, Button } from '@/components/ui'
import { useAuth } from '@/features/auth'
import { ResetPasswordForm } from '@/features/auth/components'
import { ROUTES } from '@/routes/constants'


const ResetPasswordPage = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { resetPassword, isLoading } = useAuth()
  const [isSuccess, setIsSuccess] = useState(false)

  const token = searchParams.get('token')

  useEffect(() => {
    if (!token) {
      navigate(ROUTES.LOGIN)
    }
  }, [token, navigate])

  const handleSubmit = async (password: string) => {
    if (!token) return
    
    await resetPassword(token, password)
    setIsSuccess(true)
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen page-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <Card>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full mb-4">
                <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-500" />
              </div>
              <h2 className="text-primary mb-2">Password Reset!</h2>
              <p className="text-tertiary mb-6">
                Your password has been successfully reset. You can now log in with your new password.
              </p>
              <Link to={ROUTES.LOGIN}>
                <Button variant="primary" size="lg" className="w-full">
                  Go to Login
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen page-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full mb-4">
            <Lock className="h-8 w-8 text-blue-600 dark:text-blue-500" />
          </div>
          <h1 className="text-primary mb-2">Reset Password</h1>
          <p className="text-tertiary">Enter your new password below</p>
        </div>

        {/* Form */}
        <Card>
          <ResetPasswordForm onSubmit={handleSubmit} isLoading={isLoading} />
        </Card>
      </div>
    </div>
  )
}

export default ResetPasswordPage
