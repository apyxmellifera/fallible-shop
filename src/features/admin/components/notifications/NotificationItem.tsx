import { X, AlertCircle, Package, CheckCircle, AlertTriangle, Info } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Notification } from '../../types/notification.types'
import { Button } from '@/components/ui'

interface NotificationItemProps {
  notification: Notification
  onDismiss: (id: string | number) => void
  onActionClick?: () => void
}

const iconByType: Record<Notification['type'], LucideIcon> = {
  order: Package,
  stock: AlertCircle,
  payment: AlertTriangle,
  system: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertCircle,
}

const NotificationItem = ({ notification, onDismiss, onActionClick }: NotificationItemProps) => {
  const getColors = (type: string) => {
    switch (type) {
      case 'order':
        return {
          bg: 'bg-blue-500 bg-opacity-20',
          icon: 'text-blue-400',
          border: 'border-blue-500 border-opacity-30',
        }
      case 'stock':
        return {
          bg: 'bg-yellow-500 bg-opacity-20',
          icon: 'text-yellow-400',
          border: 'border-yellow-500 border-opacity-30',
        }
      case 'payment':
      case 'error':
        return {
          bg: 'bg-red-500 bg-opacity-20',
          icon: 'text-red-400',
          border: 'border-red-500 border-opacity-30',
        }
      case 'success':
        return {
          bg: 'bg-green-500 bg-opacity-20',
          icon: 'text-green-400',
          border: 'border-green-500 border-opacity-30',
        }
      case 'warning':
        return {
          bg: 'bg-orange-500 bg-opacity-20',
          icon: 'text-orange-400',
          border: 'border-orange-500 border-opacity-30',
        }
      default:
        return {
          bg: 'bg-gray-500 bg-opacity-20',
          icon: 'text-gray-400',
          border: 'border-gray-500 border-opacity-30',
        }
    }
  }

  const Icon = iconByType[notification.type]
  const colors = getColors(notification.type)

  return (
    <div
      className={`p-4 rounded-lg border ${colors.bg} ${colors.border} ${
        notification.status === 'unread' ? 'ring-1 ring-offset-1 ring-offset-gray-800' : ''
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${colors.icon}`} aria-hidden="true" />

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-white">{notification.title}</h4>
          <p className="text-xs text-gray-400 mt-1">{notification.message}</p>

          {/* Meta */}
          <p className="text-xs text-gray-500 mt-2">
            {new Date(notification.createdAt).toLocaleTimeString()}
          </p>

          {/* Action Button */}
          {notification.actionUrl && notification.actionLabel && (
            <div className="mt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={onActionClick}
                className="text-xs"
              >
                {notification.actionLabel}
              </Button>
            </div>
          )}
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={() => onDismiss(notification.id)}
          className="text-gray-500 hover:text-gray-300 transition-colors shrink-0"
          aria-label={`Dismiss ${notification.title} notification`}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default NotificationItem
