// src/app/Providers.tsx

import type { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';

interface ProvidersProps {
  children: ReactNode;
}

/**
 * App-level providers wrapper
 * Wraps the entire app with necessary context providers
 */
export default function Providers({ children }: ProvidersProps) {
  return (
    <>
      {/* React Hot Toast notifications */}
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          // Default options
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          // Success
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10B981',
              secondary: '#fff',
            },
          },
          // Error
          error: {
            duration: 5000,
            iconTheme: {
              primary: '#EF4444',
              secondary: '#fff',
            },
          },
        }}
      />
      
      {/* Future providers will go here */}
      {/* <AuthProvider> */}
      {/* <CartProvider> */}
      {/* <ThemeProvider> */}
      
      {children}
    </>
  );
}