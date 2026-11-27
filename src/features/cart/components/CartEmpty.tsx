// src/features/cart/components/CartEmpty.tsx

import { ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui'
import { ROUTES } from '@/routes/constants'

const CartEmpty = () => {
  return (
    <div className="card-base text-center py-12">
      <div className="flex justify-center mb-4">
        <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-full transition-colors">
          <ShoppingCart className="h-12 w-12 icon-secondary" />
        </div>
      </div>

      <h2 className="text-primary mb-2">
        Your cart is empty
      </h2>
      <p className="text-tertiary mb-6">
        Add some products to get started!
      </p>

      <Link to={ROUTES.SHOP}>
        <Button variant="primary" size="lg">
          Continue Shopping
        </Button>
      </Link>
    </div>
  )
}

export default CartEmpty
