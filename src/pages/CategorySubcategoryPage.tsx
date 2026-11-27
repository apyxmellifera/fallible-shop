// src/pages/CategorySubcategoryPage.tsx

import { useSearchParams, Link } from 'react-router-dom'
import { ArrowLeft, SlidersHorizontal, Grid3x3, List, X } from 'lucide-react'
import { useEffect, useRef, useState, useCallback } from 'react'
import { useProducts } from '@/features/products'
import { ProductGrid, ProductFilters, ProductSort } from '@/features/products/components'
import { ROUTES, buildCategoryRoute } from '@/routes/constants'

const CategorySubcategoryPage = () => {
  const [searchParams] = useSearchParams()
  const categoryId = searchParams.get('category')
  const subcategoryId = searchParams.get('subcategory')

  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const filterButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const {
    paginatedProducts,
    categories,
    filters,
    sortBy,
    currentPage,
    totalPages,
    totalProducts,
    isLoading,
    updateFilter,
    setSortBy,
    setCurrentPage,
    clearFilters,
  } = useProducts()

  const productsPerPage = 12

  const category = categories.find((cat) => cat.id === Number(categoryId))
  const subcategory = category?.subcategories?.find(
    (sub) => sub.id === Number(subcategoryId)
  )

  const pageTitle = subcategory ? subcategory.name : category?.name || 'Products'
  const pageDescription = subcategory?.description || category?.description

  const closeFilters = useCallback(() => setIsFilterOpen(false), [])

  // While the drawer is open: lock page scroll, close on Escape, move focus into the
  // drawer, and return focus to the Filters button when it closes.
  useEffect(() => {
    if (!isFilterOpen) return

    const filterButton = filterButtonRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeFilters()
    }
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      filterButton?.focus()
    }
  }, [isFilterOpen, closeFilters])

  useEffect(() => {
    clearFilters()

    if (categoryId) {
      updateFilter('categoryId', Number(categoryId))
    }
    if (subcategoryId) {
      updateFilter('subcategoryId', Number(subcategoryId))
    }
  }, [categoryId, subcategoryId, clearFilters, updateFilter])

  if (!category) {
    return (
      <div className="min-h-screen page-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-primary mb-2">Category Not Found</h2>
          <p className="text-tertiary mb-6">
            The category you're looking for doesn't exist.
          </p>
          <Link to={ROUTES.SHOP} className="btn-primary">
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen page-background">
      {/* Breadcrumb and title */}
      <div className="page-header border-primary">
        <div className="container-custom py-4">
          <nav
            className="breadcrumb-scroll flex items-center gap-2 text-sm text-tertiary mb-4"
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
              to={buildCategoryRoute(category.id)}
              className="hover-link shrink-0"
            >
              {category.name}
            </Link>
            {subcategory && (
              <>
                <span className="shrink-0">/</span>
                <span className="text-primary font-medium shrink-0">
                  {subcategory.name}
                </span>
              </>
            )}
          </nav>

          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <h1 className="text-primary mb-2">{pageTitle}</h1>
              {pageDescription && (
                <p className="text-tertiary">{pageDescription}</p>
              )}
            </div>
            <Link
              to={ROUTES.SHOP}
              className="hidden sm:inline-flex items-center gap-2 hover-link transition-colors shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Shop
            </Link>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop sidebar: inline from lg: up only */}
          <aside className="hidden lg:block lg:col-span-1">
            <ProductFilters
              filters={filters}
              onFilterChange={updateFilter}
              onClearFilters={clearFilters}
              totalProducts={totalProducts}
            />
          </aside>

          <main className="lg:col-span-3 min-w-0">
            {/* Controls bar: wraps on phones so the buttons never run off the edge */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 page-section p-4 rounded-lg shadow-sm">
              <div className="flex items-center gap-4">
                {/* Opens the drawer on phones and tablets */}
                <button
                  ref={filterButtonRef}
                  type="button"
                  onClick={() => setIsFilterOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border border-primary rounded-md hover-bg-light transition-colors text-secondary"
                  aria-haspopup="dialog"
                  aria-expanded={isFilterOpen}
                  aria-controls="filter-drawer"
                >
                  <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
                  <span>Filters</span>
                </button>

                <p className="hidden lg:block text-sm text-tertiary">
                  Showing{' '}
                  <span className="font-semibold text-primary">
                    {totalProducts > 0 ? (currentPage - 1) * productsPerPage + 1 : 0}-
                    {Math.min(currentPage * productsPerPage, totalProducts)}
                  </span>{' '}
                  of{' '}
                  <span className="font-semibold text-primary">{totalProducts}</span>{' '}
                  products
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* View mode toggle (tablet and up) */}
                <div className="hidden sm:flex items-center gap-1 border border-primary rounded-md p-1 transition-colors">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-blue-600 dark:bg-blue-700 text-white'
                        : 'text-secondary hover-bg-light'
                    }`}
                    aria-label="Grid view"
                    aria-pressed={viewMode === 'grid'}
                  >
                    <Grid3x3 className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded transition-colors ${
                      viewMode === 'list'
                        ? 'bg-blue-600 dark:bg-blue-700 text-white'
                        : 'text-secondary hover-bg-light'
                    }`}
                    aria-label="List view"
                    aria-pressed={viewMode === 'list'}
                  >
                    <List className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Same sort control as the shop page */}
                <ProductSort value={sortBy} onChange={setSortBy} />
              </div>
            </div>

            <ProductGrid products={paginatedProducts} isLoading={isLoading} viewMode={viewMode} />

            {totalPages > 1 && (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="btn-outline btn-sm disabled:opacity-50 disabled:cursor-not-allowed"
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
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        className={
                          currentPage === page ? 'btn-primary btn-sm' : 'btn-outline btn-sm'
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
                  type="button"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="btn-outline btn-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile filter drawer. It sits outside the page layout and above the site header,
          so its close button is never covered. Hidden from lg: up. */}
      {isFilterOpen && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 z-60 bg-black/50 dark:bg-black/60"
            onClick={closeFilters}
            aria-hidden="true"
          />

          <div
            id="filter-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
            className="fixed inset-y-0 left-0 z-70 flex w-80 max-w-[85vw] flex-col page-section shadow-xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-primary">
              <h2 className="text-primary">Filters</h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeFilters}
                className="p-2 hover-bg-light rounded-md transition-colors"
                aria-label="Close filters"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <ProductFilters
                filters={filters}
                onFilterChange={updateFilter}
                onClearFilters={clearFilters}
                totalProducts={totalProducts}
                onAfterChange={closeFilters}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CategorySubcategoryPage
