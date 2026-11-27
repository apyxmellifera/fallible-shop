import { create } from 'zustand'
import { persist, devtools } from 'zustand/middleware'
import type { AdminUser } from '../types/admin.types'

interface AdminAuthStore {
  adminUser: AdminUser | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null

  // Actions
  loginAdmin: (email: string, password: string) => Promise<void>
  logoutAdmin: () => void
  clearError: () => void
}

// Mock admin login
const mockAdminLogin = async (email: string, password: string): Promise<AdminUser> => {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Demo admin account
  if (email === 'admin@fallible.shop' && password === 'admin123') {
    return {
      id: 999,
      email: 'admin@fallible.shop',
      firstName: 'Admin',
      lastName: 'User',
      fullName: 'Admin User',
      role: 'super_admin',
      permissions: [
        'manage_orders',
        'manage_products',
        'manage_customers',
        'manage_admins',
        'view_analytics',
        'manage_settings',
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  }

  throw new Error('Invalid admin credentials')
}

export const useAdminStore = create<AdminAuthStore>()(
  devtools(
    persist(
      (set) => ({
        adminUser: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,

        loginAdmin: async (email, password) => {
          set({ isLoading: true, error: null })
          try {
            const admin = await mockAdminLogin(email, password)
            set({
              adminUser: admin,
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

        logoutAdmin: () => {
          set({
            adminUser: null,
            isAuthenticated: false,
            error: null,
          })
        },

        clearError: () => {
          set({ error: null })
        },
      }),
      {
        name: 'admin-auth-storage',
        partialize: (state) => ({
          adminUser: state.adminUser,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    ),
    { name: 'admin-store' }
  )
)