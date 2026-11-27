import { Card } from '@/components/ui'

interface ProductPerformanceData {
  name: string
  revenue: number
  units: number
}

interface ProductPerformanceChartProps {
  data: ProductPerformanceData[]
  title?: string
}

const ProductPerformanceChart = ({ 
  data, 
  title = 'Top Performing Products'
}: ProductPerformanceChartProps) => {
  const maxRevenue = Math.max(...data.map(d => d.revenue))

  return (
    <Card className="bg-gray-800 border-gray-700">
      <div className="p-6">
        <h2 className="text-white mb-6">{title}</h2>

        <div className="space-y-4">
          {data.map((product, index) => (
            <div key={index} className="space-y-2">
              {/* Product Name */}
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white">{product.name}</p>
                <span className="text-xs font-semibold text-blue-400">${product.revenue.toLocaleString()}</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-blue-600 to-blue-400 transition-all"
                  style={{ width: `${(product.revenue / maxRevenue) * 100}%` }}
                />
              </div>

              {/* Units */}
              <p className="text-xs text-gray-500">{product.units} units sold</p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}

export default ProductPerformanceChart
