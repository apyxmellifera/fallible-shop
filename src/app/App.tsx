// src/app/App.tsx

import { AppRouter } from '@/routes'
import Providers from './Providers'
import { ThemeProvider } from './ThemeProvider'

function App() {
  return (
    <Providers>
      <ThemeProvider> 
          <AppRouter />
      </ThemeProvider>
    </Providers>
  )
}

export default App