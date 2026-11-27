import { Card } from '@/components/ui'
import { TrendingUp } from 'lucide-react'

interface SalesTrendData {
  date: string
  orders: number
  revenue: number
}

interface SalesTrendChartProps {
  data: SalesTrendData[]
  title?: string
}

const SalesTrendChart = ({ 
  data, 
  title = 'Sales Trend'
}: SalesTrendChartProps) => {
  const maxOrders = Math.max(...data.map(d => d.orders))
  const avgOrderValue = Math.round(
    data.reduce((sum, d) => sum + d.revenue, 0) / data.reduce((sum, d) => sum + d.orders, 0)
  )

  return (
    <Card className="bg-gray-800 border-gray-700">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-white">{title}</h2>
            <p className="text-sm text-gray-400 mt-1">Last 30 days</p>
          </div>
          <div className="flex items-center gap-1 px-3 py-1 bg-green-500 bg-opacity-20 text-green-400 rounded-full text-xs font-medium">
            <TrendingUp className="h-3 w-3" />
            +12%
          </div>
        </div>

        {/* Mini Chart */}
        <div className="h-48 flex items-end gap-1">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex-1 bg-linear-to-t from-purple-600 to-purple-400 rounded-t opacity-80 hover:opacity-100 transition-opacity cursor-pointer group relative"
              style={{ height: `${(item.orders / maxOrders) * 100}%` }}
              title={`${item.orders} orders, $${item.revenue.toLocaleString()}`}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gray-900 px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {item.orders} orders
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-700">
          <div>
            <p className="text-xs text-gray-400 mb-1">Total Orders</p>
            <p className="text-lg font-bold text-white">{data.reduce((sum, d) => sum + d.orders, 0)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Total Revenue</p>
            <p className="text-lg font-bold text-white">${data.reduce((sum, d) => sum + d.revenue, 0).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Avg Order Value</p>
            <p className="text-lg font-bold text-white">${avgOrderValue}</p>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default SalesTrendChart
