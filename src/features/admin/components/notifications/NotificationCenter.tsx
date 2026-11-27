import { X, Trash2, CheckCheck } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Button } from '@/components/ui'
import NotificationItem from './NotificationItem'
import { useNotifications } from '../../hooks/useNotifications'
import { useNavigate } from 'react-router-dom'
import type { Notification } from '@/features/admin/types/notification.types'

interface NotificationCenterProps {
  isOpen: boolean
  onClose: () => void
}

const NotificationCenter = ({ isOpen, onClose }: NotificationCenterProps) => {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const navigate = useNavigate()
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAll,
  } = useNotifications()

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id)
    if (notification.actionUrl) {
      navigate(notification.actionUrl)
      onClose()
    }
  }

  useEffect(() => {
    if (!isOpen) return

    closeButtonRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = panelRef.current?.querySelectorAll<HTMLElement>(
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

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Notification Panel */}
      <div
        ref={panelRef}
        className="fixed right-0 top-16 bottom-0 w-96 bg-gray-900 border-l border-gray-700 shadow-xl z-50 flex flex-col overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="notification-center-title"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-700 flex items-center justify-between shrink-0">
          <div>
            <h2 id="notification-center-title" className="text-white">Notifications</h2>
            {unreadCount > 0 && (
              <p className="text-xs text-gray-400 mt-1">{unreadCount} unread</p>
            )}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors"
            aria-label="Close notifications"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Actions */}
        {notifications.length > 0 && (
          <div className="p-4 border-b border-gray-700 flex gap-2 shrink-0">
            {unreadCount > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={markAllAsRead}
                className="flex-1 text-xs justify-center gap-1"
              >
                <CheckCheck className="h-3 w-3" />
                Mark all read
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={clearAll}
              className="flex-1 text-xs justify-center gap-1"
            >
              <Trash2 className="h-3 w-3" />
              Clear all
            </Button>
          </div>
        )}

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <p className="text-gray-400 text-sm">No notifications</p>
                <p className="text-gray-600 text-xs mt-2">You're all caught up!</p>
              </div>
            </div>
          ) : (
            notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onDismiss={removeNotification}
                onActionClick={() => handleNotificationClick(notification)}
              />
            ))
          )}
        </div>
      </div>
    </>
  )
}

export default NotificationCenter
