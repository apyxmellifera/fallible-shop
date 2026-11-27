import { useState } from 'react'
import { Calendar, Download } from 'lucide-react'
import { Card, Button } from '@/components/ui'
import RevenueChart from '@/features/admin/components/charts/RevenueChart'
import SalesTrendChart from '@/features/admin/components/charts/SalesTrendChart'
import ProductPerformanceChart from '@/features/admin/components/charts/ProductPerformanceChart'
import CustomerAnalyticsChart from '@/features/admin/components/charts/CustomerAnalyticsChart'

const AdminAnalyticsPage = () => {
  const [dateRange, setDateRange] = useState('12months')

  // Mock revenue data
  const revenueData = [
    { month: 'Jan', revenue: 4500, target: 5000 },
    { month: 'Feb', revenue: 5200, target: 5000 },
    { month: 'Mar', revenue: 4800, target: 5500 },
    { month: 'Apr', revenue: 6100, target: 5500 },
    { month: 'May', revenue: 5900, target: 6000 },
    { month: 'Jun', revenue: 7200, target: 6000 },
    { month: 'Jul', revenue: 6800, target: 6500 },
    { month: 'Aug', revenue: 7500, target: 6500 },
    { month: 'Sep', revenue: 8100, target: 7000 },
    { month: 'Oct', revenue: 8400, target: 7000 },
    { month: 'Nov', revenue: 9200, target: 8000 },
    { month: 'Dec', revenue: 10100, target: 8000 },
  ]

  // Mock sales trend data
  const salesTrendData = [
    { date: 'Day 1', orders: 42, revenue: 14560 },
    { date: 'Day 5', orders: 38, revenue: 13080 },
    { date: 'Day 10', orders: 55, revenue: 18920 },
    { date: 'Day 15', orders: 48, revenue: 16560 },
    { date: 'Day 20', orders: 62, revenue: 21420 },
    { date: 'Day 25', orders: 51, revenue: 17610 },
    { date: 'Day 30', orders: 58, revenue: 19980 },
  ]

  // Mock product performance data
  const productPerformanceData = [
    { name: 'iPhone 15 Pro Max', revenue: 143880, units: 120 },
    { name: 'MacBook Pro M3', revenue: 112455, units: 45 },
    { name: 'Samsung Galaxy S24', revenue: 127302, units: 98 },
    { name: 'iPad Pro M2', revenue: 57148, units: 52 },
    { name: 'AirPods Pro 2', revenue: 38844, units: 156 },
  ]

  // Mock customer analytics data
  const customerAnalyticsData = {
    total: 453,
    active: 398,
    inactive: 55,
    newThisMonth: 23,
    returningCustomers: 312,
    averageLifetimeValue: 1847,
  }

  // Summary stats
  const summaryStats = [
    {
      label: 'Total Revenue',
      value: '$87,229',
      change: '+12.5%',
      positive: true,
    },
    {
      label: 'Total Orders',
      value: '1,284',
      change: '+8.2%',
      positive: true,
    },
    {
      label: 'Average Order Value',
      value: '$67.90',
      change: '+3.1%',
      positive: true,
    },
    {
      label: 'Conversion Rate',
      value: '3.24%',
      change: '-0.5%',
      positive: false,
    },
  ]

  const handleExportReport = () => {
    alert('Report exported as CSV')
  }

  return (
    <div className="p-8 space-y-8">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white mb-2">Analytics</h1>
          <p className="text-gray-400">Track your store's performance and growth</p>
        </div>
        <Button variant="primary" onClick={handleExportReport} className="flex items-center gap-2">
          <Download className="h-5 w-5" />
          Export Report
        </Button>
      </div>

      {/* Date Range Selector */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg">
          <Calendar className="h-5 w-5 text-gray-400" />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-gray-800 border-0 text-white text-sm focus:outline-none"
          >
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
            <option value="90days">Last 90 days</option>
            <option value="12months">Last 12 months</option>
          </select>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryStats.map((stat, index) => (
          <Card key={index} className="bg-gray-800 border-gray-700">
            <div className="p-6">
              <p className="text-xs text-gray-400 mb-2">{stat.label}</p>
              <div className="flex items-end justify-between">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded ${
                    stat.positive
                      ? 'bg-green-500 bg-opacity-20 text-green-400'
                      : 'bg-red-500 bg-opacity-20 text-red-400'
                  }`}
                >
                  {stat.change}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Revenue and Sales Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart data={revenueData} />
        <SalesTrendChart data={salesTrendData} />
      </div>

      {/* Product and Customer Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProductPerformanceChart data={productPerformanceData} />
        <CustomerAnalyticsChart data={customerAnalyticsData} />
      </div>

      {/* Detailed Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Report */}
        <Card className="bg-gray-800 border-gray-700">
          <div className="p-6">
            <h2 className="text-white mb-6">Revenue Summary</h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Total Revenue</p>
                  <p className="text-lg font-bold text-white">$87,229</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 mb-1">vs Last Period</p>
                  <p className="text-lg font-bold text-green-400">+$9,234</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Avg Daily Revenue</p>
                  <p className="text-lg font-bold text-white">$2,908</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 mb-1">Growth</p>
                  <p className="text-lg font-bold text-green-400">+12.5%</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Total Refunds</p>
                  <p className="text-lg font-bold text-white">$1,245</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 mb-1">Refund Rate</p>
                  <p className="text-lg font-bold text-red-400">1.43%</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Sales Report */}
        <Card className="bg-gray-800 border-gray-700">
          <div className="p-6">
            <h2 className="text-white mb-6">Sales Summary</h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Total Orders</p>
                  <p className="text-lg font-bold text-white">1,284</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 mb-1">Growth</p>
                  <p className="text-lg font-bold text-green-400">+8.2%</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Avg Order Value</p>
                  <p className="text-lg font-bold text-white">$67.90</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 mb-1">Change</p>
                  <p className="text-lg font-bold text-green-400">+3.1%</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Conversion Rate</p>
                  <p className="text-lg font-bold text-white">3.24%</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 mb-1">Change</p>
                  <p className="text-lg font-bold text-red-400">-0.5%</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Traffic Sources */}
      <Card className="bg-gray-800 border-gray-700">
        <div className="p-6">
          <h2 className="text-white mb-6">Traffic Sources</h2>

          <div className="space-y-4">
            {[
              { source: 'Direct', visitors: 3421, percentage: 42 },
              { source: 'Google Search', visitors: 2156, percentage: 26 },
              { source: 'Social Media', visitors: 1843, percentage: 22 },
              { source: 'Email', visitors: 654, percentage: 8 },
              { source: 'Referral', visitors: 126, percentage: 2 },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-white">{item.source}</p>
                  <span className="text-xs text-gray-400">{item.visitors.toLocaleString()} visitors</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-linear-to-r from-blue-600 to-blue-400 transition-all"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">{item.percentage}%</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}

export default AdminAnalyticsPage
