import { useNotificationStore } from '../store/notification.store'
import toast from 'react-hot-toast'
import type { NotificationType } from '../types/notification.types'

export const useNotifications = () => {
  const store = useNotificationStore()

  const notify = (
    type: NotificationType,
    title: string,
    message: string,
    options?: {
      actionUrl?: string
      actionLabel?: string
      autoDismiss?: number
    }
  ) => {
    store.addNotification({
      type,
      title,
      message,
      actionUrl: options?.actionUrl,
      actionLabel: options?.actionLabel,
    })

    // Show toast for user feedback
    if (type === 'error') {
      toast.error(title)
    } else if (type === 'success') {
      toast.success(title)
    }
  }

  const notifyOrderPlaced = (orderId: string, customerName: string) => {
    notify('order', `New Order from ${customerName}`, `Order #${orderId} has been placed`, {
      actionUrl: `/admin/orders`,
      actionLabel: 'View Order',
    })
  }

  const notifyLowStock = (productName: string, currentStock: number) => {
    notify('stock', `Low Stock Alert`, `${productName} has only ${currentStock} units left`, {
      actionUrl: `/admin/products`,
      actionLabel: 'View Products',
    })
  }

  const notifyPaymentFailed = (orderId: string) => {
    notify('payment', `Payment Failed`, `Payment for order #${orderId} failed. Please retry.`, {
      actionUrl: `/admin/orders`,
      actionLabel: 'View Order',
    })
  }

  const notifySuccess = (message: string) => {
    notify('success', 'Success', message)
  }

  const notifyWarning = (title: string, message: string) => {
    notify('warning', title, message)
  }

  const notifyError = (title: string, message: string) => {
    notify('error', title, message)
  }

  return {
    notifications: store.notifications,
    unreadCount: store.unreadCount,
    notify,
    notifyOrderPlaced,
    notifyLowStock,
    notifyPaymentFailed,
    notifySuccess,
    notifyWarning,
    notifyError,
    markAsRead: store.markAsRead,
    markAllAsRead: store.markAllAsRead,
    removeNotification: store.removeNotification,
    clearAll: store.clearAll,
  }
}
