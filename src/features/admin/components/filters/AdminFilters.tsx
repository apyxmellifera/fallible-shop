import { ChevronDown, X } from 'lucide-react'
import { Button } from '@/components/ui'
import { useState } from 'react'

export interface FilterOption {
  label: string
  value: string
}

export interface FilterConfig {
  id: string
  label: string
  type: 'select' | 'date' | 'search'
  options?: FilterOption[]
  placeholder?: string
}

interface AdminFiltersProps {
  filters: FilterConfig[]
  onFilterChange: (filterId: string, value: string) => void
  onClearFilters: () => void
  activeFiltersCount?: number
}

const AdminFilters = ({
  filters,
  onFilterChange,
  onClearFilters,
  activeFiltersCount = 0,
}: AdminFiltersProps) => {
  const [expandedFilter, setExpandedFilter] = useState<string | null>(null)

  return (
    <div className="space-y-4">
      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-white uppercase">Filters</h3>
        {activeFiltersCount > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClearFilters}
            className="text-xs"
          >
            <X className="h-3 w-3 mr-1" />
            Clear ({activeFiltersCount})
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className="space-y-2">
        {filters.map((filter) => (
          <div key={filter.id} className="border border-gray-700 rounded-lg">
            <button
              onClick={() => setExpandedFilter(expandedFilter === filter.id ? null : filter.id)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-800 transition-colors"
            >
              <span className="text-sm font-medium text-gray-300">{filter.label}</span>
              <ChevronDown
                className={`h-4 w-4 text-gray-500 transition-transform ${
                  expandedFilter === filter.id ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedFilter === filter.id && (
              <div className="px-4 py-3 border-t border-gray-700 space-y-2 bg-gray-900">
                {filter.type === 'select' && (
                  <select
                    onChange={(e) => {
                      onFilterChange(filter.id, e.target.value)
                      setExpandedFilter(null)
                    }}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="">All {filter.label}</option>
                    {filter.options?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                )}

                {filter.type === 'date' && (
                  <input
                    type="date"
                    onChange={(e) => {
                      onFilterChange(filter.id, e.target.value)
                      setExpandedFilter(null)
                    }}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                )}

                {filter.type === 'search' && (
                  <input
                    type="text"
                    placeholder={filter.placeholder}
                    onChange={(e) => onFilterChange(filter.id, e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
                  />
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminFilters