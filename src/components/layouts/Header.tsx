// src/components/layout/Header.tsx

import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShoppingCart,
  Search,
  User,
  Menu,
  ChevronDown,
  Package,
  Heart,
  UserCircle,
  LogOut,
  LogIn,
} from 'lucide-react'
import { useCart } from '@/features/cart'
import { useAuth } from '@/features/auth'
import { useSearch } from '@/features/search/hooks/useSearch'
import { useWishlist } from '@/features/wishlist'
import SearchModal from '@/features/search/components/SearchModal'
import { ROUTES, buildCategoryRoute } from '@/routes/constants'
import type { ID } from '@/types'
import { mockCategories } from '@/features/products/mockCategories'
import type { Subcategory } from '@/features/products'

const Header = () => {
  const navigate = useNavigate()
  const { itemCount } = useCart()
  const { itemCount: wishlistCount } = useWishlist()
  const { isAuthenticated, user, logout } = useAuth()
  const searchState = useSearch()

  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false)
  const [expandedCategory, setExpandedCategory] = useState<ID | null>(null)

  const userMenuRef = useRef<HTMLDivElement>(null)
  const categoryMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!(event.target instanceof Node)) return
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false)
      }
      if (categoryMenuRef.current && !categoryMenuRef.current.contains(event.target)) {
        setIsCategoryMenuOpen(false)
        setExpandedCategory(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsCategoryMenuOpen(false)
      setExpandedCategory(null)
      setIsUserMenuOpen(false)
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  const toggleCategory = (categoryId: ID) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId)
  }

  const handleLogout = () => {
    logout()
    setIsUserMenuOpen(false)
    navigate(ROUTES.LOGIN)
  }

  return (
    <>
      <header className="page-header sticky top-0 z-50 shadow-sm dark:shadow-md">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            {/* Left: Hamburger Menu + Shop */}
            <div className="flex items-center gap-3">
              {/* Hamburger Menu */}
              <div className="relative" ref={categoryMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsCategoryMenuOpen(!isCategoryMenuOpen)}
                  className="icon-button"
                  aria-label="Toggle categories menu"
                  aria-expanded={isCategoryMenuOpen}
                  aria-controls="categories-menu"
                >
                  <Menu className="h-6 w-6" />
                </button>

                {/* Category Dropdown Menu */}
                {isCategoryMenuOpen && (
                  <>
                    {/* Mobile Overlay */}
                    <div
                      className="overlay-dark md:hidden"
                      onClick={() => {
                        setIsCategoryMenuOpen(false)
                        setExpandedCategory(null)
                      }}
                    />

                    {/* Dropdown */}
                    <div id="categories-menu" className="fixed md:absolute top-16 md:top-full left-0 md:left-0 h-[calc(100vh-64px)] md:h-auto w-80 md:w-72 page-section border-r md:border md:rounded-lg md:shadow-lg dark:md:shadow-xl overflow-y-auto z-50">
                      <div className="p-4">
                        <h3 className="text-sm font-semibold text-primary mb-3 uppercase tracking-wide">
                          Categories
                        </h3>
                        <nav className="space-y-1">
                          {mockCategories.map((category) => (
                            <div key={category.id}>
                              <button
                                type="button"
                                onClick={() => toggleCategory(category.id)}
                                className="w-full flex items-center justify-between px-3 py-2 text-secondary hover-bg-light rounded-md transition-colors"
                              >
                                <span className="font-medium">{category.name}</span>
                                <ChevronDown
                                  className={`h-4 w-4 transition-transform ${
                                    expandedCategory === category.id ? 'rotate-180' : ''
                                  }`}
                                aria-expanded={expandedCategory === category.id}
                                aria-controls={`category-${category.id}-subcategories`}
                                />
                              </button>

                              {expandedCategory === category.id &&
                                category.subcategories &&
                                category.subcategories.length > 0 && (
                                  <div id={`category-${category.id}-subcategories`} className="ml-4 mt-1 space-y-1">
                                    <Link
                                      to={buildCategoryRoute(category.id)}
                                      onClick={() => {
                                        setIsCategoryMenuOpen(false)
                                        setExpandedCategory(null)
                                      }}
                                      className="block px-3 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md transition-colors"
                                    >
                                      View All {category.name}
                                    </Link>

                                    {category.subcategories.map((subcategory: Subcategory) => (
                                      <Link
                                        key={subcategory.id}
                                        to={buildCategoryRoute(category.id, subcategory.id)}
                                        onClick={() => {
                                          setIsCategoryMenuOpen(false)
                                          setExpandedCategory(null)
                                        }}
                                        className="block px-3 py-2 text-sm text-tertiary hover-bg-light hover:text-primary rounded-md transition-colors"
                                      >
                                        {subcategory.name}
                                      </Link>
                                    ))}
                                  </div>
                                )}
                            </div>
                          ))}
                        </nav>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Shop Logo */}
              <Link to={ROUTES.SHOP} className="flex items-center gap-2">
                <span className="text-2xl hidden sm:block">🛒</span>
                <span className="text-xl font-bold text-primary ">Shop</span>
              </Link>
            </div>

            {/* Right: Search, User, Cart */}
            <div className="flex items-center gap-2 md:gap-4">
              {/* Search Button */}
              <button
                type="button"
                onClick={() => setIsSearchModalOpen(true)}
                className="icon-button"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>

              {/* User Dropdown */}
              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="icon-button"
                  aria-label="User menu"
                  aria-expanded={isUserMenuOpen}
                  aria-controls="user-menu"
                >
                  <User className="h-5 w-5" />
                </button>

                {/* User Dropdown Menu */}
                {isUserMenuOpen && (
                  <div id="user-menu" className="absolute right-0 top-full mt-2 w-56 modal-panel border border-primary z-50">
                    {isAuthenticated && user ? (
                      <>
                        {/* User Info */}
                        <div className="px-4 py-3 border-b border-primary">
                          <p className="text-sm font-medium text-primary">{user.fullName}</p>
                          <p className="text-xs text-tertiary truncate">{user.email}</p>
                        </div>

                        {/* Menu Items */}
                        <Link
                          to={ROUTES.PROFILE}
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2 text-secondary hover-bg-light transition-colors"
                        >
                          <UserCircle className="h-5 w-5" />
                          <span>My Account</span>
                        </Link>
                        <Link
                          to={ROUTES.ORDERS}
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2 text-secondary hover-bg-light transition-colors"
                        >
                          <Package className="h-5 w-5" />
                          <span>My Orders</span>
                        </Link>
                        <Link
                          to={ROUTES.WISHLIST}
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2 text-secondary hover-bg-light transition-colors"
                        >
                          <Heart className="h-5 w-5" />
                          <span>
                            Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
                          </span>
                        </Link>

                        {/* Logout */}
                        <div className="border-t border-primary mt-2 pt-2">
                          <button
                            type="button"
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors w-full"
                          >
                            <LogOut className="h-5 w-5" />
                            <span>Log Out</span>
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Not Logged In */}
                        <Link
                          to={ROUTES.LOGIN}
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2 text-secondary hover-bg-light transition-colors"
                        >
                          <LogIn className="h-5 w-5" />
                          <span>Log In</span>
                        </Link>
                        <Link
                          to={ROUTES.SIGNUP}
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2 text-secondary hover-bg-light transition-colors"
                        >
                          <UserCircle className="h-5 w-5" />
                          <span>Sign Up</span>
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Cart Button with Badge */}
              <Link
                to={ROUTES.CART}
                className="relative icon-button"
                aria-label={`Shopping cart with ${itemCount} items`}
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 right-0 bg-blue-600 dark:bg-blue-700 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        searchState={searchState}
      />
    </>
  )
}

export default Header
