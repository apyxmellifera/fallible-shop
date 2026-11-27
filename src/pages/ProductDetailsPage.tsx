// src/pages/ProductDetailsPage.tsx

import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ShoppingCart, Heart, Star, Truck, Shield, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { Button, Card, Spinner, ImageGallery } from '@/components/ui'
import { useProduct, type ProductSpecification } from '@/features/products'
import { useCart } from '@/features/cart'
import { useWishlist } from '@/features/wishlist'
import { ReviewSection } from '@/features/reviews'
import {
  ROUTES,
  buildCategoryRoute
} from '@/routes/constants'
import toast from 'react-hot-toast'

const PRODUCT_TABS = ['description', 'specifications', 'reviews'] as const
type ProductTab = (typeof PRODUCT_TABS)[number]

const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { product, isLoading, error } = useProduct(id!)
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()

  // Page UI state
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<ProductTab>('description')

  if (isLoading) {
    return (
      <div className="min-h-screen page-background flex items-center justify-center">
        <Spinner size="lg" label="Loading product..." />
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen page-background flex items-center justify-center">
        <Card className="max-w-md text-center">
          <h2 className="text-primary mb-2">Product Not Found</h2>
          <p className="text-tertiary mb-6">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Button variant="primary" onClick={() => navigate(ROUTES.SHOP)}>
            Back to Shop
          </Button>
        </Card>
      </div>
    )
  }

  // Calculate discount
  const hasDiscount =
    product.compareAtPrice !== undefined && product.compareAtPrice > product.price
  const discountPercentage = hasDiscount && product.compareAtPrice
    ? Math.round(
        ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
      )
    : 0

  // Page orchestration handlers
  const handleAddToCart = () => {
    addToCart(product, quantity)
    setQuantity(1)
  }

  const handleAddToWishlist = () => {
    const isNowInWishlist = toggleWishlist(product)
    toast.success(
      isNowInWishlist
        ? 'Added to wishlist'
        : 'Removed from wishlist'
    )
  }

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity)
    }
  }

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, currentTab: ProductTab) => {
    const currentIndex = PRODUCT_TABS.indexOf(currentTab)
    const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!direction) return

    event.preventDefault()
    const nextTab = PRODUCT_TABS[(currentIndex + direction + PRODUCT_TABS.length) % PRODUCT_TABS.length]
    setActiveTab(nextTab)
    document.getElementById(`product-tab-${nextTab}`)?.focus()
  }

  // Shared classes for the three tab buttons. Labels never wrap, and the
  // tab row scrolls sideways on phones instead of pushing the page wider.
  const tabClass = (tab: ProductTab) =>
    `py-4 border-b-2 font-medium whitespace-nowrap shrink-0 transition-colors ${
      activeTab === tab
        ? 'border-blue-600 text-blue-600 dark:border-blue-500 dark:text-blue-400'
        : 'border-transparent text-tertiary hover:text-secondary'
    }`

  return (
    <div className="min-h-screen page-background">
      {/* Breadcrumb */}
      <div className="page-header border-primary">
        <div className="container-custom py-4">
          <nav
            className="breadcrumb-scroll flex items-center gap-2 text-sm text-tertiary overflow-x-auto"
            aria-label="Breadcrumb"
          >
            <Link to={ROUTES.HOME} className="hover-link shrink-0">
              Home
            </Link>
            <span className="shrink-0">/</span>
            <Link to={ROUTES.SHOP} className="hover-link shrink-0">
              Shop
            </Link>
            <span className="shrink-0">/</span>
            <Link
              to={buildCategoryRoute(product.category.id)}
              className="hover-link shrink-0"
            >
              {product.category.name}
            </Link>
            {product.subcategory && (
              <>
                <span className="shrink-0">/</span>
                <Link
                  to={buildCategoryRoute(product.category.id, product.subcategory.id)}
                  className="hover-link shrink-0"
                >
                  {product.subcategory.name}
                </Link>
              </>
            )}
            <span className="shrink-0">/</span>
            <span className="text-primary font-medium shrink-0">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-custom py-8">
        {/* Back Button */}
        <Link
          to={ROUTES.SHOP}
          className="inline-flex items-center gap-2 hover-link mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Image Gallery */}
          <div className="min-w-0">
            <ImageGallery images={product.images} productName={product.name} />
          </div>

          {/* Right Column - Product Details */}
          <div className="min-w-0">
            {/* Brand */}
            {product.brand && (
              <p className="text-sm text-hint uppercase tracking-wide mb-2">
                {product.brand}
              </p>
            )}

            {/* Title */}
            <h1 className="product-title text-primary mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    aria-hidden="true"
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'fill-gray-200 dark:fill-gray-700 text-gray-200 dark:text-gray-700'
                    }`}
                  />
                ))}
                <span className="ml-2 text-lg font-semibold text-primary">
                  {product.rating.toFixed(1)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className="text-tertiary hover:text-primary transition-colors"
              >
                ({product.reviewCount} reviews)
              </button>
            </div>

            {/* Price: wraps on narrow screens so the savings badge never overflows */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-6">
              <span className="price-lg text-primary">
                ${product.price.toFixed(2)}
              </span>
              {hasDiscount && product.compareAtPrice && (
                <>
                  <span className="price-compare text-hint">
                    ${product.compareAtPrice.toFixed(2)}
                  </span>
                  <span className="badge-danger shrink-0 whitespace-nowrap">
                    Save {discountPercentage}%
                  </span>
                </>
              )}
            </div>

            {/* Short Description */}
            {product.shortDescription && (
              <p className="text-lg text-secondary mb-6 leading-relaxed">
                {product.shortDescription}
              </p>
            )}

            {/* Stock Status */}
            <div className="mb-6">
              {product.isInStock ? (
                <div className="flex items-center gap-2 text-green-600 dark:text-green-500">
                  <div className="h-3 w-3 bg-green-600 dark:bg-green-500 rounded-full" aria-hidden="true" />
                  <span className="font-medium">
                    In Stock ({product.stock} available)
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-red-600 dark:text-red-500">
                  <div className="h-3 w-3 bg-red-600 dark:bg-red-500 rounded-full" aria-hidden="true" />
                  <span className="font-medium">Out of Stock</span>
                </div>
              )}
            </div>

            {/* Quantity Selector */}
            {product.isInStock && (
              <div className="mb-6">
                <label className="form-label block mb-3">Quantity</label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="btn-outline btn-sm w-10 h-10 p-0 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="text-xl font-semibold w-12 text-center text-primary">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stock}
                    className="btn-outline btn-sm w-10 h-10 p-0 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 mb-8">
              <Button
                variant="primary"
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={!product.isInStock}
              >
                <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                Add to Cart
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleAddToWishlist}
                aria-label="Add to wishlist"
                className="w-12 h-12 p-0 flex items-center justify-center"
              >
                <Heart
                  aria-hidden="true"
                  className={`h-6 w-6 ${
                    isInWishlist(product.id) ? 'fill-red-600 text-red-600' : ''
                  }`}
                />
              </Button>
            </div>

            {/* Features */}
            <Card bordered className="p-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-secondary">
                  <Truck className="h-5 w-5 text-blue-600 dark:text-blue-500 shrink-0" aria-hidden="true" />
                  <span>Free shipping on orders over $50</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-secondary">
                  <Shield className="h-5 w-5 text-blue-600 dark:text-blue-500 shrink-0" aria-hidden="true" />
                  <span>1 year warranty included</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-secondary">
                  <RotateCcw className="h-5 w-5 text-blue-600 dark:text-blue-500 shrink-0" aria-hidden="true" />
                  <span>30-day return policy</span>
                </div>
              </div>
            </Card>

            {/* Additional Info */}
            <div className="mt-6 text-sm text-tertiary space-y-2 wrap-break-words">
              <p>SKU: <span className="text-secondary font-mono">{product.sku}</span></p>
              <p>Currency: <span className="text-secondary">{product.currency.toUpperCase()}</span></p>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16 min-w-0">
          <Card>
            {/* Tab Headers: scrolls sideways on narrow screens instead of overflowing */}
            <div className="border-b border-primary">
              <nav
                className="flex gap-4 sm:gap-8 px-4 sm:px-6 overflow-x-auto scrollbar-hide"
                role="tablist"
                aria-label="Product information tabs"
              >
                <button
                  id="product-tab-description"
                  type="button"
                  role="tab"
                  onClick={() => setActiveTab('description')}
                  onKeyDown={(event) => handleTabKeyDown(event, 'description')}
                  className={tabClass('description')}
                  aria-selected={activeTab === 'description'}
                  aria-controls="product-panel-description"
                  tabIndex={activeTab === 'description' ? 0 : -1}
                >
                  Description
                </button>
                <button
                  id="product-tab-specifications"
                  type="button"
                  role="tab"
                  onClick={() => setActiveTab('specifications')}
                  onKeyDown={(event) => handleTabKeyDown(event, 'specifications')}
                  className={tabClass('specifications')}
                  aria-selected={activeTab === 'specifications'}
                  aria-controls="product-panel-specifications"
                  tabIndex={activeTab === 'specifications' ? 0 : -1}
                >
                  Specifications
                </button>
                <button
                  id="product-tab-reviews"
                  type="button"
                  role="tab"
                  onClick={() => setActiveTab('reviews')}
                  onKeyDown={(event) => handleTabKeyDown(event, 'reviews')}
                  className={tabClass('reviews')}
                  aria-selected={activeTab === 'reviews'}
                  aria-controls="product-panel-reviews"
                  tabIndex={activeTab === 'reviews' ? 0 : -1}
                >
                  Reviews ({product.reviewCount})
                </button>
              </nav>
            </div>

            {/* Tab Content: less padding on phones so text has room */}
            <div className="p-4 sm:p-6 min-w-0">
              {/* Description Tab */}
              {activeTab === 'description' && (
                <div id="product-panel-description" role="tabpanel" aria-labelledby="product-tab-description">
                  <h2 className="text-primary mb-4">
                    Product Description
                  </h2>
                  <div className="max-w-none min-w-0">
                    <p className="text-secondary leading-relaxed whitespace-pre-wrap wrap-break-words">
                      {product.description}
                    </p>
                  </div>

                  {/* Tags */}
                  {product.tags && product.tags.length > 0 && (
                    <div className="mt-8">
                      <h3 className="text-sm font-semibold text-primary mb-4 uppercase tracking-wide">
                        Tags
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {product.tags.map((tag: string) => (
                          <span
                            key={tag}
                            className="badge-primary break-all"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Specifications Tab */}
              {activeTab === 'specifications' && (
                <div id="product-panel-specifications" role="tabpanel" aria-labelledby="product-tab-specifications">
                  <h2 className="text-primary mb-6">
                    Technical Specifications
                  </h2>
                  {product.specifications && product.specifications.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {product.specifications.map((spec: ProductSpecification, index: number) => (
                        <div
                          key={index}
                          className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700"
                        >
                          {/* shrink-0: the label keeps its width and wraps only at spaces, never mid-word */}
                          <span className="font-medium text-primary shrink-0">
                            {spec.label}
                          </span>
                          <span className="text-secondary sm:text-right min-w-0 word-break-words">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-tertiary text-center py-8">
                      No specifications available.
                    </p>
                  )}
                </div>
              )}

              {/* Reviews Tab */}
              {activeTab === 'reviews' && (
                <div id="product-panel-reviews" role="tabpanel" aria-labelledby="product-tab-reviews" className="min-w-0">
                  <ReviewSection productId={product.id} />
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailsPage
