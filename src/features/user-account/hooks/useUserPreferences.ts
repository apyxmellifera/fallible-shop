import { useState, useEffect } from 'react'
import { USER_ACCOUNT_STORAGE_KEYS } from '../constants'
import type { UserPreferences } from '../types'

const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'system',
  language: 'en',
  currency: 'USD',
  emailNotifications: true,
  smsNotifications: false,
}

export const useUserPreferences = () => {
  const [preferences, setPreferences] = useState<UserPreferences>(DEFAULT_PREFERENCES)
  const [isLoaded, setIsLoaded] = useState(false)

  // ✅ Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(USER_ACCOUNT_STORAGE_KEYS.USER_PREFERENCES)
      if (saved) {
        const parsed = JSON.parse(saved)
        setPreferences(parsed)
      } else {
        // Save defaults to localStorage
        localStorage.setItem(
          USER_ACCOUNT_STORAGE_KEYS.USER_PREFERENCES,
          JSON.stringify(DEFAULT_PREFERENCES)
        )
      }
    } catch {
      setPreferences(DEFAULT_PREFERENCES)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // ✅ Update preferences and save to localStorage
  const updatePreferences = (newPreferences: UserPreferences) => {
    setPreferences(newPreferences)
    try {
      localStorage.setItem(
        USER_ACCOUNT_STORAGE_KEYS.USER_PREFERENCES,
        JSON.stringify(newPreferences)
      )
    } catch {
      // Persisting preferences is best-effort when browser storage is unavailable.
    }
  }

  return { preferences, updatePreferences, isLoaded }
}
