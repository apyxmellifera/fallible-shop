import { Bell } from 'lucide-react'
import { useNotifications } from '../../hooks/useNotifications'

interface NotificationBellProps {
  onClick: () => void
}

const NotificationBell = ({ onClick }: NotificationBellProps) => {
  const { unreadCount } = useNotifications()

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative p-2 text-gray-400 hover:text-white transition-colors"
      aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
    >
      <Bell className="h-5 w-5" aria-hidden="true" />
      {unreadCount > 0 && (
        <span aria-hidden="true" className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
          {unreadCount > 9 ? '9+' : unreadCount}
        </span>
      )}
    </button>
  )
}

export default NotificationBell
