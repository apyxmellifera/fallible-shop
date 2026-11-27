import { Card } from '@/components/ui'

interface SalesTrendData {
  date: string
  sales: number
  revenue: number
}

interface AdminSalesChartProps {
  data: SalesTrendData[]
}

const AdminSalesChart = ({ data }: AdminSalesChartProps) => {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <div className="mb-6">
        <h2 className="text-white mb-1">Sales Trend</h2>
        <p className="text-sm text-gray-400">Last 7 days</p>
      </div>

      {/* Simple SVG Chart */}
      <div className="w-full h-80 flex items-end gap-2 px-4">
        {data.map((item, index) => {
          const maxValue = Math.max(...data.map((d) => d.revenue))
          const heightPercent = (item.revenue / maxValue) * 100

          return (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div className="w-full flex items-end justify-center h-64">
                <div
                  className="w-full bg-linear-to-t from-blue-600 to-blue-400 rounded-t opacity-80 hover:opacity-100 transition-opacity"
                  style={{ height: `${heightPercent}%` }}
                  title={`${item.date}: $${item.revenue}`}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">{item.date.split(' ')[1]}</p>
            </div>
          )
        })}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-700">
        <div>
          <p className="text-xs text-gray-400 mb-1">Avg Revenue</p>
          <p className="text-lg font-bold text-white">
            ${Math.round(data.reduce((sum, d) => sum + d.revenue, 0) / data.length).toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Total Sales</p>
          <p className="text-lg font-bold text-white">
            ${data.reduce((sum, d) => sum + d.revenue, 0).toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Days</p>
          <p className="text-lg font-bold text-white">{data.length}</p>
        </div>
      </div>
    </Card>
  )
}

export default AdminSalesChart
