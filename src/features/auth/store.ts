import { create } from 'zustand'
import { persist, devtools } from 'zustand/middleware'
import type { AuthUser, LoginCredentials, SignupData, OAuthProfile, PasswordResetRequest } from '../auth/types/auth.types'
import type { User } from '../user-account'

interface AuthStore {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null

  // Actions
  login: (credentials: LoginCredentials) => Promise<void>
  signup: (data: SignupData) => Promise<void>
  loginWithOAuth: (profile: OAuthProfile) => Promise<void>
  logout: () => void
  clearError: () => void
  updateProfile: (data: Partial<AuthUser>) => void
  requestPasswordReset: (data: PasswordResetRequest) => Promise<void>
  resetPassword: (token: string, password: string) => Promise<void>
}

// Mock OAuth login
const mockOAuthLogin = async (profile: OAuthProfile): Promise<AuthUser> => {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const users = JSON.parse(localStorage.getItem('users') || '[]')
  const existingUser = users.find((u: User) => u.email === profile.email)

  if (existingUser) {
    return {
      ...existingUser,
      token: 'token-' + Date.now(),
    }
  }

  const newUser = {
    id: Date.now(),
    email: profile.email,
    firstName: profile.firstName,
    lastName: profile.lastName,
    fullName: `${profile.firstName} ${profile.lastName}`,
    avatar: profile.avatar,
    role: 'customer' as const,
    emailVerifiedAt: new Date().toISOString(),
    provider: profile.provider,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  users.push(newUser)
  localStorage.setItem('users', JSON.stringify(users))

  return {
    ...newUser,
    token: 'token-' + Date.now(),
  }
}

const mockLogin = async (credentials: LoginCredentials): Promise<AuthUser> => {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const users = JSON.parse(localStorage.getItem('users') || '[]')
  const user = users.find((u: User) => u.email === credentials.email)

  if (credentials.email === 'demo@fallible.shop' && credentials.password === 'demo1234') {
    return {
      id: 1,
      email: 'demo@fallible.shop',
      firstName: 'Demo',
      lastName: 'User',
      fullName: 'Demo User',
      role: 'customer',
      emailVerifiedAt: new Date().toISOString(),
      provider: 'email',
      token: 'demo-token-' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  }

  if (user && user.password === credentials.password) {
    return {
      ...user,
      token: 'token-' + Date.now(),
    }
  }

  throw new Error('Invalid email or password')
}

const mockSignup = async (data: SignupData): Promise<AuthUser> => {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const users = JSON.parse(localStorage.getItem('users') || '[]')
  const existingUser = users.find((u: User) => u.email === data.email)

  if (existingUser) {
    throw new Error('User with this email already exists')
  }

  const newUser = {
    id: Date.now(),
    email: data.email,
    password: data.password,
    firstName: data.firstName,
    lastName: data.lastName,
    fullName: `${data.firstName} ${data.lastName}`,
    phone: data.phone,
    role: 'customer' as const,
    emailVerifiedAt: undefined, 
    provider: 'email' as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  users.push(newUser)
  localStorage.setItem('users', JSON.stringify(users))

  return {
    ...newUser,
    token: 'token-' + Date.now(),
  }
}

const mockPasswordResetRequest = async (data: PasswordResetRequest): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  const user = users.find((u: User) => u.email === data.email)
  
  if (!user) {
    // Don't reveal if email exists for security
    return
  }

  // Store reset token
  const resetToken = 'reset-' + Date.now()
  const resetTokens = JSON.parse(localStorage.getItem('resetTokens') || '{}')
  resetTokens[resetToken] = {
    email: data.email,
    expiresAt: Date.now() + 3600000, // 1 hour
  }
  localStorage.setItem('resetTokens', JSON.stringify(resetTokens))

  // In real app, send email with reset link
  console.log('Password reset link:', `/reset-password?token=${resetToken}`)
}

const mockPasswordReset = async (token: string, password: string): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const resetTokens = JSON.parse(localStorage.getItem('resetTokens') || '{}')
  const tokenData = resetTokens[token]

  if (!tokenData || tokenData.expiresAt < Date.now()) {
    throw new Error('Invalid or expired reset token')
  }

  const users = JSON.parse(localStorage.getItem('users') || '[]')
  const userIndex = users.findIndex((u: User) => u.email === tokenData.email)

  if (userIndex === -1) {
    throw new Error('User not found')
  }

  users[userIndex].password = password
  localStorage.setItem('users', JSON.stringify(users))

  // Remove used token
  delete resetTokens[token]
  localStorage.setItem('resetTokens', JSON.stringify(resetTokens))
}

export const useAuthStore = create<AuthStore>()(
  devtools(
    persist(
      (set, get) => ({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,

        login: async (credentials) => {
          set({ isLoading: true, error: null })
          try {
            const user = await mockLogin(credentials)
            set({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            })
          } catch (error) {
            set({
              isLoading: false,
              error: error instanceof Error ? error.message : 'Login failed',
            })
            throw error
          }
        },

        signup: async (data) => {
          set({ isLoading: true, error: null })
          try {
            const user = await mockSignup(data)
            set({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            })
          } catch (error) {
            set({
              isLoading: false,
              error: error instanceof Error ? error.message : 'Signup failed',
            })
            throw error
          }
        },

        loginWithOAuth: async (profile) => {
          set({ isLoading: true, error: null })
          try {
            const user = await mockOAuthLogin(profile)
            set({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            })
          } catch (error) {
            set({
              isLoading: false,
              error: error instanceof Error ? error.message : 'OAuth login failed',
            })
            throw error
          }
        },

        logout: () => {
          set({
            user: null,
            isAuthenticated: false,
            error: null,
          })
        },

        clearError: () => {
          set({ error: null })
        },

        updateProfile: (data) => {
          const currentUser = get().user
          if (currentUser) {
            set({
              user: {
                ...currentUser,
                ...data,
                fullName: data.firstName && data.lastName 
                  ? `${data.firstName} ${data.lastName}`
                  : currentUser.fullName,
              },
            })
          }
        },

        requestPasswordReset: async (data) => {
          set({ isLoading: true, error: null })
          try {
            await mockPasswordResetRequest(data)
            set({ isLoading: false })
          } catch (error) {
            set({
              isLoading: false,
              error: error instanceof Error ? error.message : 'Password reset request failed',
            })
            throw error
          }
        },

        resetPassword: async (token, password) => {
          set({ isLoading: true, error: null })
          try {
            await mockPasswordReset(token, password)
            set({ isLoading: false })
          } catch (error) {
            set({
              isLoading: false,
              error: error instanceof Error ? error.message : 'Password reset failed',
            })
            throw error
          }
        },
      }),
      {
        name: 'auth-storage',
        partialize: (state) => ({
          user: state.user,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    ),
    { name: 'auth-store' }
  )
)