import type { ReactNode } from 'react'

export interface AdminTableColumn<T> {
  key: keyof T
  label: string
  render?: (row: T) => ReactNode
  width?: string
  align?: 'left' | 'center' | 'right'
}

interface AdminTableProps<T> {
  columns: AdminTableColumn<T>[]
  data: T[]
  isLoading?: boolean
  emptyMessage?: string
  onRowClick?: (row: T) => void
  actions?: (row: T) => ReactNode
}

const AdminTable = <T extends object>({
  columns,
  data,
  isLoading = false,
  emptyMessage = 'No data found',
  onRowClick,
  actions,
}: AdminTableProps<T>) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-400">Loading...</p>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-400">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-700">
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className={`px-6 py-4 text-left text-xs font-medium text-gray-400 ${
                  column.align === 'right' ? 'text-right' : ''
                } ${column.align === 'center' ? 'text-center' : ''}`}
                style={{ width: column.width }}
              >
                {column.label}
              </th>
            ))}
            {actions && <th className="px-6 py-4 text-left text-xs font-medium text-gray-400">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              onClick={() => onRowClick?.(row)}
              onKeyDown={(event) => {
                if (event.currentTarget !== event.target) return
                if (onRowClick && (event.key === 'Enter' || event.key === ' ')) {
                  event.preventDefault()
                  onRowClick(row)
                }
              }}
              tabIndex={onRowClick ? 0 : undefined}
              className={`border-b border-gray-700 ${
                onRowClick ? 'hover:bg-gray-700 cursor-pointer transition-colors' : 'hover:bg-gray-700 transition-colors'
              }`}
            >
              {columns.map((column) => (
                <td
                  key={String(column.key)}
                  className={`px-6 py-4 text-sm ${
                    column.align === 'right' ? 'text-right' : ''
                  } ${column.align === 'center' ? 'text-center' : ''}`}
                >
                  {column.render ? column.render(row) : String(row[column.key] ?? '')}
                </td>
              ))}
              {actions && <td className="px-6 py-4 text-sm">{actions(row)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AdminTable
