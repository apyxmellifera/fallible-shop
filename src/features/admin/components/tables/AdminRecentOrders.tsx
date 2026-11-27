import { ShoppingCart, Clock, CheckCircle } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui'

const AdminRecentOrders = () => {
  const recentOrders = [
    {
      id: '#12856',
      customer: 'John Doe',
      total: 1299,
      status: 'pending',
      items: 2,
      date: '2 hours ago',
    },
    {
      id: '#12855',
      customer: 'Jane Smith',
      total: 599,
      status: 'processing',
      items: 1,
      date: '5 hours ago',
    },
    {
      id: '#12854',
      customer: 'Mike Johnson',
      total: 1899,
      status: 'shipped',
      items: 3,
      date: '1 day ago',
    },
    {
      id: '#12853',
      customer: 'Sarah Williams',
      total: 399,
      status: 'delivered',
      items: 1,
      date: '2 days ago',
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500 bg-opacity-20 text-yellow-400'
      case 'processing':
        return 'bg-blue-500 bg-opacity-20 text-blue-400'
      case 'shipped':
        return 'bg-purple-500 bg-opacity-20 text-purple-400'
      case 'delivered':
        return 'bg-green-500 bg-opacity-20 text-green-400'
      default:
        return 'bg-gray-500 bg-opacity-20 text-gray-400'
    }
  }

  const getStatusIcon = (status: string): LucideIcon => {
    switch (status) {
      case 'pending':
        return Clock
      case 'delivered':
        return CheckCircle
      default:
        return ShoppingCart
    }
  }

  return (
    <Card className="bg-gray-800 border-gray-700 overflow-hidden">
      <div className="p-6 border-b border-gray-700">
        <h2 className="text-white">Recent Orders</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-400">Order</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-400">Customer</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-400">Items</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-400">Status</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-400">Amount</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-400">Date</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => {
              const StatusIcon = getStatusIcon(order.status)

              return (
                <tr key={order.id} className="border-b border-gray-700 hover:bg-gray-700 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium text-white">{order.id}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-300">{order.customer}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-300">{order.items}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}
                    >
                      <StatusIcon className="h-3 w-3" />
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-white">${order.total.toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-400">{order.date}</p>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

export default AdminRecentOrders
