import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui'
import { useAuth } from '@/features/auth'
import { SignupForm, OAuthButtons } from '@/features/auth/components'
import { ROUTES } from '@/routes/constants'
import type { SignupData } from '@/features/auth/types/auth.types'

const SignupPage = () => {
  const navigate = useNavigate()
  const { isAuthenticated, signup, isLoading } = useAuth()

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.SHOP, { replace: true })
    }
  }, [isAuthenticated, navigate])

  const handleSignup = async (data: SignupData) => {
    await signup(data)
  }

  return (
    <div className="min-h-screen page-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="font-bold text-primary mb-2">Create Account</h1>
          <p className="text-tertiary">Join Fallible Shop today</p>
        </div>

        {/* Signup Form */}
        <Card>
          {/* OAuth Buttons First */}
          <OAuthButtons />
          
          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-primary" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 page-section text-hint">Or sign up with email</span>
            </div>
          </div>

          {/* Signup Form */}
          <SignupForm onSubmit={handleSignup} isLoading={isLoading} />
        </Card>

        {/* Additional Info */}
        <p className="mt-8 text-center text-sm text-hint">
          By creating an account, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  )
}

export default SignupPage
