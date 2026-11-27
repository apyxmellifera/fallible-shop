// src/features/admin/types.ts

export interface AdminUser {
  id: string|number
  firstName: string
  lastName: string
  email: string
  fullName: string
  role: 'admin' | 'super_admin'
  permissions:string[]
  createdAt: string
  updatedAt: string
}

export type AdminPermission = 
  | 'view_dashboard'
  | 'manage_products'
  | 'manage_orders'
  | 'manage_customers'
  | 'manage_settings'

export interface DashboardStats {
  totalSales: number
  totalOrders: number
  totalCustomers: number
  totalProducts: number
}