import { Card } from '@/components/ui'

interface RevenueChartData {
  month: string
  revenue: number
  target: number
}

interface RevenueChartProps {
  data: RevenueChartData[]
  title?: string
  period?: string
}

const RevenueChart = ({ 
  data, 
  title = 'Revenue Overview',
  period = 'Last 12 months'
}: RevenueChartProps) => {
  const maxValue = Math.max(...data.map(d => Math.max(d.revenue, d.target)))

  return (
    <Card className="bg-gray-800 border-gray-700">
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-white mb-1">{title}</h2>
          <p className="text-sm text-gray-400">{period}</p>
        </div>

        {/* Chart */}
        <div className="h-80 flex items-end gap-3">
          {data.map((item, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              {/* Bar Chart */}
              <div className="w-full flex items-end gap-1 h-64">
                {/* Actual Revenue */}
                <div
                  className="flex-1 bg-linear-to-t from-blue-600 to-blue-400 rounded-t opacity-80 hover:opacity-100 transition-opacity cursor-pointer group relative"
                  style={{ height: `${(item.revenue / maxValue) * 100}%` }}
                  title={`Revenue: $${item.revenue.toLocaleString()}`}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    ${item.revenue.toLocaleString()}
                  </div>
                </div>

                {/* Target */}
                <div
                  className="w-1 bg-gray-600 rounded opacity-50"
                  style={{ height: `${(item.target / maxValue) * 100}%` }}
                  title={`Target: $${item.target.toLocaleString()}`}
                />
              </div>

              {/* Label */}
              <p className="text-xs text-gray-500 mt-2">{item.month}</p>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex gap-6 mt-6 pt-6 border-t border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-sm" />
            <p className="text-xs text-gray-400">Actual Revenue</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-1 bg-gray-600 rounded-sm" />
            <p className="text-xs text-gray-400">Target</p>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default RevenueChart
