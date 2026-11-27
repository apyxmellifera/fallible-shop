import { useAdminStore } from '../store/auth.store'
import toast from 'react-hot-toast'

export const useAdminAuth = () => {
  const {
    adminUser,
    isAuthenticated,
    isLoading,
    error,
    loginAdmin: loginAdminStore,
    logoutAdmin: logoutAdminStore,
    clearError,
  } = useAdminStore()

  const loginAdmin = async (email: string, password: string) => {
    try {
      await loginAdminStore(email, password)
      toast.success('Admin logged in successfully!')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Login failed')
      throw error
    }
  }

  const logoutAdmin = () => {
    logoutAdminStore()
    toast.success('Admin logged out')
  }

  return {
    adminUser,
    isAuthenticated,
    isLoading,
    error,
    loginAdmin,
    logoutAdmin,
    clearError,
  }
}