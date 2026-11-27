import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type CookiePreferences = {
  necessary: boolean
  analytics: boolean
  marketing: boolean
}

interface CookieConsentStore {
  hasConsent: boolean
  showBanner: boolean
  preferences: CookiePreferences

  // Actions
  acceptAll: () => void
  rejectAll: () => void
  savePreferences: (preferences: CookiePreferences) => void
  showSettings: () => void
  hideBanner: () => void
}

export const useCookieConsentStore = create<CookieConsentStore>()(
  persist(
    (set) => ({
      hasConsent: false,
      showBanner: true,
      preferences: {
        necessary: true, // Always required
        analytics: false,
        marketing: false,
      },

      acceptAll: () => {
        set({
          hasConsent: true,
          showBanner: false,
          preferences: {
            necessary: true,
            analytics: true,
            marketing: true,
          },
        })
      },

      rejectAll: () => {
        set({
          hasConsent: true,
          showBanner: false,
          preferences: {
            necessary: true,
            analytics: false,
            marketing: false,
          },
        })
      },

      savePreferences: (preferences) => {
        set({
          hasConsent: true,
          showBanner: false,
          preferences: {
            ...preferences,
            necessary: true, // Always true
          },
        })
      },

      showSettings: () => {
        set({ showBanner: true })
      },

      hideBanner: () => {
        set({ showBanner: false })
      },
    }),
    {
      name: 'cookie-consent',
    }
  )
)