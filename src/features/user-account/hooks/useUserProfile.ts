// src/features/user-account/hooks/useUserProfile.ts

import { useState } from 'react'
import { useAuth } from '@/features/auth'
import toast from 'react-hot-toast'
import type { UpdateProfileData } from '../types'  

export const useUserProfile = () => {
  const [isLoading, setIsLoading] = useState(false)
  const { user, updateProfile: updateProfileStore } = useAuth()

  const updateProfile = async (data: UpdateProfileData) => {
    setIsLoading(true)
    try {
      updateProfileStore(data)
      toast.success('Profile updated!')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update profile')
    } finally {
      setIsLoading(false)
    }
  }

  return { updateProfile, isLoading, user }
}