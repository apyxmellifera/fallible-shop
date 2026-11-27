import { useState } from 'react'
import { Plus, Trash2, Edit2 } from 'lucide-react'
import { Card, Button } from '@/components/ui'
import AdminTable from '@/features/admin/components/tables/AdminTable'
import AdminFilters, { type FilterConfig } from '@/features/admin/components/filters/AdminFilters'
import AdminModal from '@/features/admin/components/modals/AdminModal'
import ConfirmationModal from '@/features/admin/components/modals/ConfirmationModal'
import ProductForm from '@/features/admin/components/forms/ProductForm'
import type { ProductFormData } from '@/features/admin/components/forms/ProductForm'
import type { AdminTableColumn } from '@/features/admin/components/tables/AdminTable'
import toast from 'react-hot-toast'

interface Product {
  id: number
  name: string
  brand: string
  sku: string
  category: string
  price: number
  compareAtPrice?: number
  stock: number
  isFeatured: boolean
  isTrending: boolean
  status: 'active' | 'draft' | 'archived'
}

const AdminProductsPage = () => {
  // Mock data
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      brand: 'Apple',
      sku: 'IPHONE-15-PM',
      category: 'smartphones',
      price: 1199,
      compareAtPrice: 1299,
      stock: 45,
      isFeatured: true,
      isTrending: true,
      status: 'active',
    },
    {
      id: 2,
      name: 'Samsung Galaxy S24 Ultra',
      brand: 'Samsung',
      sku: 'SAMSUNG-S24-U',
      category: 'smartphones',
      price: 1299,
      stock: 32,
      isFeatured: true,
      isTrending: false,
      status: 'active',
    },
    {
      id: 3,
      name: 'MacBook Pro M3',
      brand: 'Apple',
      sku: 'MACBOOK-M3',
      category: 'laptops',
      price: 1999,
      compareAtPrice: 2199,
      stock: 18,
      isFeatured: false,
      isTrending: true,
      status: 'active',
    },
    {
      id: 4,
      name: 'iPad Pro M2',
      brand: 'Apple',
      sku: 'IPAD-PRO-M2',
      category: 'tablets',
      price: 899,
      stock: 0,
      isFeatured: false,
      isTrending: false,
      status: 'active',
    },
  ])

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<'view' | 'edit' | 'add'>('view')
  const [isLoading, setIsLoading] = useState(false)
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [productToDelete, setProductToDelete] = useState<number | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [filters, setFilters] = useState({
    status: '',
    search: '',
    category: '',
  })

  // Filter config
  const filterConfig: FilterConfig[] = [
    {
      id: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Draft', value: 'draft' },
        { label: 'Archived', value: 'archived' },
      ],
    },
    {
      id: 'category',
      label: 'Category',
      type: 'select',
      options: [
        { label: 'Smartphones', value: 'smartphones' },
        { label: 'Laptops', value: 'laptops' },
        { label: 'Tablets', value: 'tablets' },
        { label: 'Smartwatches', value: 'smartwatches' },
        { label: 'Headphones', value: 'headphones' },
      ],
    },
    {
      id: 'search',
      label: 'Search',
      type: 'search',
      placeholder: 'Product name or SKU...',
    },
  ]

  // Filter products
  const filteredProducts = products.filter((product) => {
    if (filters.status && product.status !== filters.status) return false
    if (filters.category && product.category !== filters.category) return false
    if (
      filters.search &&
      !product.name.toLowerCase().includes(filters.search.toLowerCase()) &&
      !product.sku.includes(filters.search)
    )
      return false
    return true
  })

  const handleFilterChange = (filterId: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterId]: value,
    }))
  }

  const handleClearFilters = () => {
    setFilters({
      status: '',
      search: '',
      category: '',
    })
  }

  const handleOpenAddModal = () => {
    setSelectedProduct(null)
    setModalMode('add')
    setIsModalOpen(true)
  }

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product)
    setModalMode('view')
    setIsModalOpen(true)
  }

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product)
    setModalMode('edit')
    setIsModalOpen(true)
  }

  const handleDeleteClick = (productId: number) => {
    setProductToDelete(productId)
    setIsConfirmOpen(true)
  }

  const handleConfirmDelete = async () => {
    if (productToDelete === null) return

    setIsDeleting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      setProducts((prev) => prev.filter((p) => p.id !== productToDelete))
      toast.success('Product deleted successfully')
      setIsConfirmOpen(false)
      setProductToDelete(null)
    } finally {
      setIsDeleting(false)
    }
  }

  const handleSubmitProduct = async (data: ProductFormData) => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (modalMode === 'add') {
        const newProduct: Product = {
          id: Math.max(...products.map((p) => p.id), 0) + 1,
          ...data,
          isFeatured: data.isFeatured ?? false,
          isTrending: data.isTrending ?? false,
          status: 'active',
        }
        setProducts((prev) => [newProduct, ...prev])
        toast.success('Product added successfully')
      } else if (selectedProduct && modalMode === 'edit') {
        setProducts((prev) =>
          prev.map((p) =>
            p.id === selectedProduct.id
              ? { ...p, ...data }
              : p
          )
        )
        toast.success('Product updated successfully')
      }

      setIsModalOpen(false)
      setSelectedProduct(null)
    } finally {
      setIsLoading(false)
    }
  }

  const activeFiltersCount = Object.values(filters).filter((v) => v).length

  // Table columns
  const columns: AdminTableColumn<Product>[] = [
    {
      key: 'name',
      label: 'Product',
    },
    {
      key: 'brand',
      label: 'Brand',
      width: '100px',
    },
    {
      key: 'sku',
      label: 'SKU',
      width: '120px',
    },
    {
      key: 'price',
      label: 'Price',
      width: '100px',
      align: 'right',
      render: (product) => `$${product.price}`,
    },
    {
      key: 'stock',
      label: 'Stock',
      width: '80px',
      align: 'center',
      render: (product) => (
        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
          product.stock > 0
            ? 'bg-green-500 bg-opacity-20 text-green-400'
            : 'bg-red-500 bg-opacity-20 text-red-400'
        }`}>
          {product.stock > 0 ? product.stock : 'Out of stock'}
        </span>
      ),
    },
    {
      key: 'isFeatured',
      label: 'Featured',
      width: '80px',
      align: 'center',
      render: (product) => (
        <span className={`text-xs font-medium ${product.isFeatured ? 'text-blue-400' : 'text-gray-500'}`}>
          {product.isFeatured ? '⭐' : '—'}
        </span>
      ),
    },
  ]

  return (
    <div className="p-8 space-y-8">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white mb-2">Products</h1>
          <p className="text-gray-400">Manage your product catalog</p>
        </div>
        <Button variant="primary" onClick={handleOpenAddModal} className="flex items-center gap-2">
          <Plus className="h-5 w-5" />
          Add Product
        </Button>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Filters */}
        <div>
          <AdminFilters
            filters={filterConfig}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            activeFiltersCount={activeFiltersCount}
          />
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <Card className="bg-gray-800 border-gray-700">
            {/* Header */}
            <div className="p-6 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-white">Products List</h2>
                  <p className="text-sm text-gray-400 mt-1">Showing {filteredProducts.length} products</p>
                </div>
                <Button variant="outline" size="sm">
                  Export
                </Button>
              </div>
            </div>

            {/* Table */}
            <AdminTable
              columns={columns}
              data={filteredProducts}
              emptyMessage="No products found matching your filters"
              onRowClick={handleViewProduct}
              actions={(product) => (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleEditProduct(product)
                    }}
                    className="p-2 text-gray-400 hover:text-blue-400 transition-colors"
                    title="Edit product"
                    aria-label={`Edit ${product.name}`}
                  >
                    <Edit2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDeleteClick(product.id)
                    }}
                    className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                    title="Delete product"
                    aria-label={`Delete ${product.name}`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            />
          </Card>
        </div>
      </div>

      {/* Product Modal */}
      <AdminModal
        isOpen={isModalOpen}
        title={
          modalMode === 'add'
            ? 'Add New Product'
            : modalMode === 'edit'
              ? `Edit ${selectedProduct?.name}`
              : selectedProduct?.name || 'Product Details'
        }
        onClose={() => {
          setIsModalOpen(false)
          setSelectedProduct(null)
        }}
        size="lg"
        footer={
          modalMode !== 'view' ? (
            <>
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
            </>
          ) : (
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Close
            </Button>
          )
        }
      >
        {modalMode === 'view' ? (
          // View Mode
          selectedProduct && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Product Name</p>
                  <p className="text-sm font-medium text-white">{selectedProduct.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Brand</p>
                  <p className="text-sm font-medium text-white">{selectedProduct.brand}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">SKU</p>
                  <p className="text-sm font-medium text-white">{selectedProduct.sku}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Category</p>
                  <p className="text-sm font-medium text-white capitalize">{selectedProduct.category}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Price</p>
                  <p className="text-sm font-medium text-white">${selectedProduct.price}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Stock</p>
                  <p className="text-sm font-medium text-white">{selectedProduct.stock} units</p>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <p className="text-xs text-gray-400 mb-2">Status</p>
                <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                  selectedProduct.status === 'active'
                    ? 'bg-green-500 bg-opacity-20 text-green-400'
                    : 'bg-yellow-500 bg-opacity-20 text-yellow-400'
                }`}>
                  {selectedProduct.status.charAt(0).toUpperCase() + selectedProduct.status.slice(1)}
                </span>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleEditProduct(selectedProduct)}
                >
                  Edit Product
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDeleteClick(selectedProduct.id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          )
        ) : (
          // Form Mode (Add/Edit)
          <ProductForm
            initialData={selectedProduct || undefined}
            isLoading={isLoading}
            onSubmit={handleSubmitProduct}
            onCancel={() => setIsModalOpen(false)}
          />
        )}
      </AdminModal>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={isConfirmOpen}
        title="Delete Product?"
        message={`Are you sure you want to delete "${
          products.find((p) => p.id === productToDelete)?.name
        }"? This action cannot be undone.`}
        confirmText="Delete Product"
        cancelText="Keep Product"
        isDangerous={true}
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setIsConfirmOpen(false)
          setProductToDelete(null)
        }}
      />
    </div>
  )
}

export default AdminProductsPage
