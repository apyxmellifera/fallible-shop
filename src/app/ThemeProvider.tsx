// src/app/ThemeProvider.tsx

import { useEffect } from 'react'
import { useAuth } from '@/features/auth'

interface ThemeProviderProps {
  children: React.ReactNode
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    const html = document.documentElement
    const savedTheme = localStorage.getItem('theme') || 'light'

    // ✅ Only apply saved theme if authenticated
    if (isAuthenticated) {
      if (savedTheme === 'system') {
        // Detect OS preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        if (prefersDark) {
          html.setAttribute('data-theme', 'dark')
        } else {
          html.removeAttribute('data-theme')
        }
      } else if (savedTheme === 'dark') {
        html.setAttribute('data-theme', 'dark')
      } else {
        html.removeAttribute('data-theme')
      }
    } else {
      // ✅ Force light mode for guests (even if preference saved)
      html.removeAttribute('data-theme')
    }
  }, [isAuthenticated])

  return <>{children}</>
}

export default ThemeProvider