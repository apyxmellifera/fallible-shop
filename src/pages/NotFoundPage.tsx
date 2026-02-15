// src/pages/NotFoundPage.tsx

import { Link } from 'react-router-dom';
import { ROUTES } from '@/config/routes';

 const NotFoundPage = ()=> {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-gray-300">404</h1>
        <h2 className="text-3xl font-semibold text-gray-900 mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to={ROUTES.HOME} className="btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
export default NotFoundPage;