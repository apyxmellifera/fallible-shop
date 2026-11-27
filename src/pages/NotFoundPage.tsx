// src/pages/NotFoundPage.tsx

import { Link } from 'react-router-dom'
import { ROUTES } from '@/routes/constants'

const NotFoundPage = () => {
  return (
    <div className="min-h-screen page-background flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-7xl sm:text-9xl font-bold text-gray-200 dark:text-gray-700">
          404
        </h1>
        <h2 className=" font-semibold text-primary mb-4">
          Page Not Found
        </h2>
        <p className="text-secondary mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to={ROUTES.HOME} className="btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage