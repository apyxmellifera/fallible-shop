import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Card } from '@/components/ui'
import { useAuth } from '@/features/auth'
import { LoginForm, OAuthButtons } from '@/features/auth/components'
import { ROUTES } from '@/routes/constants'
import type { LoginCredentials } from '@/features/auth/types/auth.types'

const getRedirectPath = (state: unknown): string => {
  if (typeof state !== 'object' || state === null || !('from' in state)) return ROUTES.SHOP
  const from = state.from
  if (typeof from !== 'object' || from === null || !('pathname' in from)) return ROUTES.SHOP
  return typeof from.pathname === 'string' ? from.pathname : ROUTES.SHOP
}

const LoginPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, login, isLoading } = useAuth()

  useEffect(() => {
    if (isAuthenticated) {
      navigate(getRedirectPath(location.state), { replace: true })
    }
  }, [isAuthenticated, navigate, location])

  const handleLogin = async (credentials: LoginCredentials) => {
    await login(credentials)
  }

  return (
    <div className="min-h-screen page-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="font-bold text-primary mb-2">Welcome Back</h1>
          <p className="text-tertiary">Sign in to your Fallible Shop account</p>
        </div>

        {/* Login Form */}
        <Card>
          <LoginForm onSubmit={handleLogin} isLoading={isLoading} />
          
          {/* OAuth Buttons */}
          <div className="mt-6">
            <OAuthButtons />
          </div>
        </Card>

        {/* Additional Info */}
        <p className="mt-8 text-center text-sm text-hint">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  )
}

export default LoginPage
