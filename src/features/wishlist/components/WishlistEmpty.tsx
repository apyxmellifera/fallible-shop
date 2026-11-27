// src/components/WishlistEmpty.tsx

import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui'
import { ROUTES } from '@/routes/constants'

const WishlistEmpty = () => {
  return (
    <div className="text-center py-16">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
        <Heart className="h-10 w-10 text-tertiary" />
      </div>
      <h2 className="text-primary mb-2">Your wishlist is empty</h2>
      <p className="text-tertiary mb-8 max-w-md mx-auto">
        Start adding items to your wishlist by clicking the heart icon on products you love
      </p>
      <Link to={ROUTES.SHOP}>
        <Button variant="primary" size="lg">
          Continue Shopping
        </Button>
      </Link>
    </div>
  )
}

export default WishlistEmpty
