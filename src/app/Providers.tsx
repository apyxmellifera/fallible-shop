import type { ReactNode } from 'react'
import { Toaster } from 'react-hot-toast'
import  CookieBanner  from '@/features/cookies/components/CookieBanner'
import { TOAST_DURATION, ERROR_TOAST_DURATION } from '@/utils' 

interface ProvidersProps {
  children: ReactNode
}

const Providers = ({ children }: ProvidersProps) => {
  return (
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          duration: TOAST_DURATION, 
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: TOAST_DURATION,
            iconTheme: {
              primary: '#10B981',
              secondary: '#fff',
            },
          },
          error: {
            duration: ERROR_TOAST_DURATION,
            iconTheme: {
              primary: '#EF4444',
              secondary: '#fff',
            },
          },
        }}
      />

      <CookieBanner />
      {children}
    </>
  )
}

export default Providers