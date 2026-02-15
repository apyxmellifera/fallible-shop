// src/pages/HomePage.tsx

import { Link } from 'react-router-dom';
import { ROUTES } from '@/config/routes';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      <div className="container-custom py-16">
        <div className="text-center">
          {/* Logo/Brand */}
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            🛒 Fallible Shop
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            An intentionally vulnerable e-commerce platform for learning 
            manual testing, security concepts, and quality assurance.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center mb-16">
            <Link to={ROUTES.SHOP} className="btn-primary btn-lg">
              Start Shopping
            </Link>
            <Link to={ROUTES.LOGIN} className="btn-outline btn-lg">
              Login
            </Link>
          </div>
          
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="card">
              <div className="text-4xl mb-4">🐛</div>
              <h3 className="text-xl font-semibold mb-2">Intentional Bugs</h3>
              <p className="text-gray-600">
                Discover and document realistic system failures
              </p>
            </div>
            
            <div className="card">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold mb-2">Security Flaws</h3>
              <p className="text-gray-600">
                Learn to identify common vulnerabilities
              </p>
            </div>
            
            <div className="card">
              <div className="text-4xl mb-4">🧪</div>
              <h3 className="text-xl font-semibold mb-2">Testing Practice</h3>
              <p className="text-gray-600">
                Practice manual and automated testing
              </p>
            </div>
          </div>
          
          {/* Status Badge */}
          <div className="mt-12">
            <span className="badge-warning">
              ⚠️ Educational purposes only - Not for production use
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}