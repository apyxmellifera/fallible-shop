import { Card } from '@/components/ui'
import { Users, UserCheck, UserX } from 'lucide-react'

interface CustomerAnalyticsData {
  total: number
  active: number
  inactive: number
  newThisMonth: number
  returningCustomers: number
  averageLifetimeValue: number
}

interface CustomerAnalyticsChartProps {
  data: CustomerAnalyticsData
}

const CustomerAnalyticsChart = ({ data }: CustomerAnalyticsChartProps) => {
  const activePercentage = Math.round((data.active / data.total) * 100)
  const inactivePercentage = Math.round((data.inactive / data.total) * 100)

  return (
    <Card className="bg-gray-800 border-gray-700">
      <div className="p-6">
        <h2 className="text-white mb-6">Customer Analytics</h2>

        {/* Main Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-gray-700">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Users className="h-4 w-4 text-blue-400" />
              <p className="text-xs text-gray-400">Total Customers</p>
            </div>
            <p className="text-2xl font-bold text-white">{data.total}</p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <UserCheck className="h-4 w-4 text-green-400" />
              <p className="text-xs text-gray-400">Active</p>
            </div>
            <p className="text-2xl font-bold text-white">{data.active}</p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <UserX className="h-4 w-4 text-red-400" />
              <p className="text-xs text-gray-400">Inactive</p>
            </div>
            <p className="text-2xl font-bold text-white">{data.inactive}</p>
          </div>
        </div>

        {/* Status Distribution */}
        <div className="mb-6">
          <p className="text-sm font-medium text-white mb-3">Customer Status Distribution</p>
          <div className="flex gap-2">
            <div className="flex-1">
              <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-green-500"
                  style={{ width: `${activePercentage}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">Active {activePercentage}%</p>
            </div>
            <div className="flex-1">
              <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-red-500"
                  style={{ width: `${inactivePercentage}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">Inactive {inactivePercentage}%</p>
            </div>
          </div>
        </div>

        {/* Additional Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-gray-900 rounded-lg">
            <p className="text-xs text-gray-400 mb-1">New This Month</p>
            <p className="text-xl font-bold text-white">{data.newThisMonth}</p>
          </div>

          <div className="p-3 bg-gray-900 rounded-lg">
            <p className="text-xs text-gray-400 mb-1">Returning Customers</p>
            <p className="text-xl font-bold text-white">{data.returningCustomers}</p>
          </div>

          <div className="col-span-2 p-3 bg-gray-900 rounded-lg">
            <p className="text-xs text-gray-400 mb-1">Avg Lifetime Value</p>
            <p className="text-xl font-bold text-white">${data.averageLifetimeValue.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default CustomerAnalyticsChart
