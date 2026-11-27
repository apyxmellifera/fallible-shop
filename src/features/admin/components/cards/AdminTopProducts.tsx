import { TrendingUp } from 'lucide-react'
import { Card } from '@/components/ui'

const AdminTopProducts = () => {
  const topProducts = [
    { name: 'iPhone 15 Pro Max', sales: 120, revenue: 143880 },
    { name: 'MacBook Pro M3', sales: 45, revenue: 112455 },
    { name: 'Samsung Galaxy S24', sales: 98, revenue: 127302 },
    { name: 'iPad Pro M2', sales: 52, revenue: 57148 },
    { name: 'AirPods Pro 2', sales: 156, revenue: 38844 },
  ]

  return (
    <Card className="bg-gray-800 border-gray-700">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="h-5 w-5 text-blue-400" />
        <h2 className="text-white">Top Products</h2>
      </div>

      <div className="space-y-3">
        {topProducts.map((product, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
            <div className="flex-1">
              <p className="text-sm font-medium text-white">{product.name}</p>
              <p className="text-xs text-gray-500">${product.revenue.toLocaleString()} revenue</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-blue-400">{product.sales}</p>
              <p className="text-xs text-gray-500">sold</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default AdminTopProducts
