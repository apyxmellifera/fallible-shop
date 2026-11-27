import type { ID } from '@/types/common.types'

export type NotificationType = 'order' | 'stock' | 'payment' | 'system' | 'success' | 'warning' | 'error'
export type NotificationStatus = 'unread' | 'read'

export interface Notification {
  id: ID
  type: NotificationType
  title: string
  message: string
  status: NotificationStatus
  createdAt: string
  actionUrl?: string
  actionLabel?: string
  icon?: string
}

export interface NotificationState {
  notifications: Notification[]
  unreadCount: number
}