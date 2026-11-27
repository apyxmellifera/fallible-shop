import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { Notification } from '../types/notification.types'

interface NotificationStore {
  notifications: Notification[]
  unreadCount: number

  // Actions
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt' | 'status'>) => void
  markAsRead: (notificationId: string | number) => void
  markAllAsRead: () => void
  removeNotification: (notificationId: string | number) => void
  clearAll: () => void
  dismissNotification: (notificationId: string | number, delay?: number) => void
}

export const useNotificationStore = create<NotificationStore>()(
  devtools(
    (set, get) => ({
      notifications: [],
      unreadCount: 0,

      addNotification: (notification) => {
        const newNotification: Notification = {
          ...notification,
          id: Date.now(),
          createdAt: new Date().toISOString(),
          status: 'unread',
        }

        set((state) => ({
          notifications: [newNotification, ...state.notifications],
          unreadCount: state.unreadCount + 1,
        }))

        // Auto-dismiss non-critical notifications after 5 seconds
        if (notification.type !== 'order' && notification.type !== 'stock') {
          setTimeout(() => {
            get().dismissNotification(newNotification.id)
          }, 5000)
        }
      },

      markAsRead: (notificationId) => {
        set((state) => {
          const notification = state.notifications.find((n) => n.id === notificationId)
          if (!notification || notification.status === 'read') return state

          return {
            notifications: state.notifications.map((n) =>
              n.id === notificationId ? { ...n, status: 'read' } : n
            ),
            unreadCount: state.unreadCount - 1,
          }
        })
      },

      markAllAsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, status: 'read' })),
          unreadCount: 0,
        }))
      },

      removeNotification: (notificationId) => {
        set((state) => {
          const notification = state.notifications.find((n) => n.id === notificationId)
          return {
            notifications: state.notifications.filter((n) => n.id !== notificationId),
            unreadCount:
              notification?.status === 'unread' ? state.unreadCount - 1 : state.unreadCount,
          }
        })
      },

      clearAll: () => {
        set({
          notifications: [],
          unreadCount: 0,
        })
      },

      dismissNotification: (notificationId, delay = 0) => {
        if (delay > 0) {
          setTimeout(() => {
            get().removeNotification(notificationId)
          }, delay)
        } else {
          get().removeNotification(notificationId)
        }
      },
    }),
    { name: 'notification-store' }
  )
)
