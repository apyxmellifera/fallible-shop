// src/features/products/components/ProductSort.tsx

import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { ProductSortOption } from '../types'
import { SORT_OPTIONS } from '../constants'

interface ProductSortProps {
  value: ProductSortOption
  onChange: (value: ProductSortOption) => void
}

const ProductSort = ({ value, onChange }: ProductSortProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const currentLabel = SORT_OPTIONS.find((opt) => opt.value === value)?.label || 'Sort'

  const handleSelect = (option: ProductSortOption) => {
    onChange(option)
    setIsOpen(false)
  }

  // Escape closes the menu. The listener is only attached while the menu is open.
  useEffect(() => {
    if (!isOpen) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen])

  return (
    // inline-block: the wrapper is only as wide as the button, so the panel's
    // left-0 / right-0 are measured from the button, not the whole toolbar.
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-secondary border border-primary rounded-md hover-bg-light transition-colors"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'product-sort-options' : undefined}
      >
        <span className="text-sm font-medium">{currentLabel}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <>
          {/* Overlay: click outside to close */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Dropdown: opens from the button's left edge on phones so it stays on screen,
              and from its right edge from sm: up */}
          <div
            id="product-sort-options"
            className="absolute left-0 sm:left-auto sm:right-0 top-full mt-2 w-56 modal-panel border border-primary z-50"
          >
            <div className="space-y-1 p-2" role="group" aria-label="Sort products">
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                    value === option.value
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-primary font-medium'
                      : 'text-secondary hover-bg-light'
                  }`}
                  aria-pressed={value === option.value}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default ProductSort