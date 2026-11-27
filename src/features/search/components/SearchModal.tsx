// src/features/search/components/SearchModal.tsx

import { useEffect, useRef } from 'react'
import { Search, X, TrendingUp, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Input, Spinner } from '@/components/ui'
import { buildRoute, ROUTES } from '@/routes/constants'
import type { SearchState } from '../hooks/useSearch'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  searchState: SearchState
}

const SearchModal = ({ isOpen, onClose, searchState }: SearchModalProps) => {
  const {
    query,
    searchResults,
    isSearching,
    search,
    suggestions,
    recentSearches,
    commitSearch,
    removeRecentSearch,
    clearRecentSearches,
  } = searchState

  const inputRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  // Focus the input shortly after opening
  useEffect(() => {
    if (!isOpen) return
    const timer = setTimeout(() => inputRef.current?.focus(), 100)
    return () => clearTimeout(timer)
  }, [isOpen])

  // The hook outlives the modal, so clear the query when the modal closes
  useEffect(() => {
    if (!isOpen) search('')
  }, [isOpen, search])

  // Escape closes, Tab stays inside the dialog, and body scroll is locked while open
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      if (event.shiftKey && document.activeElement === firstElement) {
        lastElement.focus()
        event.preventDefault()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        firstElement.focus()
        event.preventDefault()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const hasQuery = query.trim().length > 0

  // Picking a recent term or suggestion: record it, then run it
  const handleTermSelect = (term: string) => {
    commitSearch(term)
    search(term)
  }

  // Picking a product: record the query, then close (Link handles navigation)
  const handleProductClick = () => {
    commitSearch(query)
    onClose()
  }

  const renderSuggestions = (label: string) => {
    if (suggestions.length === 0) return null

    return (
      <div className="space-y-2">
        <div className="search-popular-label">
          <TrendingUp className="h-4 w-4" aria-hidden="true" />
          <span className="text-sm font-medium">{label}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => handleTermSelect(term)}
              className="search-tag"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    )
  }

  // Empty query: recent searches first, then popular suggestions
  const renderIdle = () => (
    <div className="space-y-6">
      {recentSearches.length > 0 && (
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="search-popular-label">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span className="text-sm font-medium">Recent searches</span>
            </div>
            <button
              type="button"
              onClick={clearRecentSearches}
              className="text-sm hover-link"
            >
              Clear all
            </button>
          </div>
          <ul className="space-y-1">
            {recentSearches.map((term) => (
              <li key={term} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleTermSelect(term)}
                  className="flex-1 text-left px-3 py-2 rounded-md text-secondary hover-bg-light"
                >
                  {term}
                </button>
                <button
                  type="button"
                  onClick={() => removeRecentSearch(term)}
                  className="icon-button"
                  aria-label={`Remove ${term} from recent searches`}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {renderSuggestions('Popular searches')}
    </div>
  )

  return (
    <div className="modal-overlay z-50" onClick={onClose}>
      <div className="flex min-h-full items-start justify-center p-4 pt-20">
        <div
          ref={dialogRef}
          className="modal-panel w-full max-w-2xl z-50"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
        >
          {/* Search input */}
          <div className="relative border-b border-primary">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500"
              aria-hidden="true"
            />
            <Input
              ref={inputRef}
              type="search"
              placeholder="Search products..."
              value={query}
              onChange={(e) => search(e.target.value)}
              className="w-full pl-12 pr-12 py-4 border-0 text-lg focus:ring-0"
            />
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 transition-colors"
              aria-label="Close search"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Body */}
          <div className="max-h-96 overflow-y-auto p-4">
            {!hasQuery ? (
              renderIdle()
            ) : isSearching ? (
              <div className="flex items-center justify-center py-8">
                <Spinner size="md" />
              </div>
            ) : searchResults.length > 0 ? (
              <div className="space-y-6">
                {renderSuggestions('Related')}

                <div className="space-y-2">
                  <p className="text-sm text-tertiary mb-3">
                    Found {searchResults.length} product{searchResults.length !== 1 ? 's' : ''}
                  </p>
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      to={buildRoute(ROUTES.PRODUCT_DETAILS, { id: product.slug })}
                      onClick={handleProductClick}
                      className="search-result-item"
                    >
                      <img
                        src={product.thumbnail}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-md shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-primary line-clamp-1">{product.name}</h3>
                        <p className="text-sm text-tertiary">{product.brand}</p>
                        <p className="text-lg font-bold text-primary">${product.price}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="search-no-results">
                  <p>No products found for "{query.trim()}"</p>
                </div>
                {renderSuggestions('Did you mean')}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchModal