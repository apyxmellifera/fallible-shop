// src/features/user-account/hooks/useTheme.ts

import { useEffect } from 'react'
import { useUserPreferences } from './useUserPreferences'

const applyTheme = (theme: 'light' | 'dark' | 'system') => {
  const html = document.documentElement

  if (theme === 'system') {
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    if (isDark) {
      html.setAttribute('data-theme', 'dark')
    } else {
      html.removeAttribute('data-theme')
    }
  } else if (theme === 'dark') {
    html.setAttribute('data-theme', 'dark')
  } else {
    html.removeAttribute('data-theme')
  }
}

export const useTheme = () => {
  const { preferences, updatePreferences, isLoaded } = useUserPreferences()

  // Restore from localStorage on app load
  useEffect(() => {
    if (!isLoaded) return

    // Sync user preference to localStorage
    localStorage.setItem('theme', preferences.theme)
    applyTheme(preferences.theme)
  }, [isLoaded, preferences.theme])

  // Listen to system theme changes
  useEffect(() => {
    if (preferences.theme !== 'system') return

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    
    const handleChange = () => {
      applyTheme('system')
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [preferences.theme])

  const setTheme = (theme: 'light' | 'dark' | 'system') => {
    //  Save to localStorage immediately so ThemeProvider can find it
    localStorage.setItem('theme', theme)
    
    //  Apply DOM change immediately
    applyTheme(theme)
    
    //  Save to user preferences (server/account)
    updatePreferences({
      ...preferences,
      theme,
    })
  }

  return {
    theme: preferences.theme,
    setTheme,
  }
}
