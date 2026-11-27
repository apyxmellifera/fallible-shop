// src/pages/ShopPage.tsx

import { useState, useEffect } from 'react'
import HeroCarousel from '@/components/ui/HeroCarousel'
import { useProducts } from '@/features/products'
import { ProductGrid, ProductSort } from '@/features/products/components'
import SearchModal from '@/features/search/components/SearchModal'
import { useSearch } from '@/features/search/hooks/useSearch'

const ShopPage = () => {
  const {
    paginatedProducts,
    sortBy,
    currentPage,
    totalPages,
    totalProducts,
    isLoading,
    setSortBy,
    setCurrentPage,
    clearFilters,
  } = useProducts()

  const searchState = useSearch()
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false)

  const productsPerPage = 12

  // Clear filters when component mounts
  useEffect(() => {
    clearFilters()
  }, [clearFilters])

  return (
    <div className="min-h-screen page-background">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Main Content - Products Only */}
      <div className="container-custom py-6 md:py-8">
        <main>
          {/* Sort + Results Count */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-6 border-b border-primary">
            <p className="text-sm text-tertiary">
              Showing{' '}
              <span className="font-semibold text-secondary">
                {totalProducts > 0 ? (currentPage - 1) * productsPerPage + 1 : 0}-
                {Math.min(currentPage * productsPerPage, totalProducts)}
              </span>{' '}
              of <span className="font-semibold text-secondary">{totalProducts}</span>{' '}
              products
            </p>
            <ProductSort value={sortBy} onChange={setSortBy} />
          </div>

          {/* Product Grid */}
          <ProductGrid products={paginatedProducts} isLoading={isLoading} />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="btn-outline btn-sm disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Previous page"
              >
                Previous
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                  const showPage =
                    page === 1 ||
                    page === totalPages ||
                    (page >= currentPage - 1 && page <= currentPage + 1)

                  if (!showPage) {
                    if (page === currentPage - 2 || page === currentPage + 2) {
                      return (
                        <span key={page} className="px-2 text-tertiary">
                          ...
                        </span>
                      )
                    }
                    return null
                  }

                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={
                        currentPage === page
                          ? 'btn-primary btn-sm'
                          : 'btn-outline btn-sm'
                      }
                      aria-label={`Go to page ${page}`}
                      aria-current={currentPage === page ? 'page' : undefined}
                    >
                      {page}
                    </button>
                  )
                })}
              </div>

              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="btn-outline btn-sm disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Next page"
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        searchState={searchState}
      />
    </div>
  )
}

export default ShopPage