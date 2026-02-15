// src/app/Router.tsx

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ROUTES } from '@/config/routes';

// Pages
import HomePage from '@/pages/HomePage';
import NotFoundPage from '@/pages/NotFoundPage'; 
// import { HomePage, NotFoundPage } from '@/pages';


/**
 * App routing configuration
 */
export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path={ROUTES.HOME} element={<HomePage />} />
        
        {/* 404 - Must be last */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}