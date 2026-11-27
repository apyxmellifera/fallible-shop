import { BrowserRouter, Routes } from 'react-router-dom'
import ScrollToTop from '@/components/layouts/ScrollToTop'
import { PublicRoutes } from './PublicRoutes'
import { AuthRoutes } from './AuthRoutes'
import { CustomerRoutes } from './CustomerRoutes'
import { AdminRoutes } from './AdminRoutes'

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {PublicRoutes}
        {AuthRoutes}
        {CustomerRoutes}
        {AdminRoutes}
      </Routes>
    </BrowserRouter>
  )
}