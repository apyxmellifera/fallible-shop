import { useAuthStore } from '../store'
import toast from 'react-hot-toast'
import type { LoginCredentials, SignupData, OAuthProfile, PasswordResetRequest } from '../types/auth.types'

export const useAuth = () => {
  const {
    user,
    isAuthenticated,
    isLoading,
    error,
    login: loginStore,
    signup: signupStore,
    loginWithOAuth: loginWithOAuthStore,
    logout: logoutStore,
    requestPasswordReset: requestPasswordResetStore,
    resetPassword: resetPasswordStore,
    clearError,
    updateProfile,
  } = useAuthStore()

  const login = async (credentials: LoginCredentials) => {
    try {
      await loginStore(credentials)
      toast.success('Welcome back!')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Login failed')
      throw error
    }
  }

  const signup = async (data: SignupData) => {
    try {
      await signupStore(data)
      toast.success('Account created successfully!')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Signup failed')
      throw error
    }
  }

  const loginWithOAuth = async (profile: OAuthProfile) => {
    try {
      await loginWithOAuthStore(profile)
      toast.success(`Welcome ${profile.firstName}!`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'OAuth login failed')
      throw error
    }
  }

  const requestPasswordReset = async (data: PasswordResetRequest) => {
    try {
      await requestPasswordResetStore(data)
      toast.success('Password reset link sent to your email')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to send reset link')
      throw error
    }
  }

  const resetPassword = async (token: string, password: string) => {
    try {
      await resetPasswordStore(token, password)
      toast.success('Password reset successfully!')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Password reset failed')
      throw error
    }
  }

  const logout = () => {
    logoutStore()
    toast.success('Logged out successfully')
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    signup,
    loginWithOAuth,
    requestPasswordReset,
    resetPassword,
    logout,
    clearError,
    updateProfile,
  }
}