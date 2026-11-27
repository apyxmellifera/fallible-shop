import { Route } from 'react-router-dom'
import { ROUTES } from './constants'
import HomePage from '@/pages/HomePage'

export const PublicRoutes = (
  <>
    <Route path={ROUTES.HOME} element={<HomePage />} />
  </>
)