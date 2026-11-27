import {
  DollarSign,
  ShoppingCart,
  Clock,
  Users,
  TrendingUp,
  Package,
} from 'lucide-react'
import KPICard from '@/features/admin/components/KPICard'
import AdminSalesChart from '@/features/admin/components/charts/AdminSalesChart'
import AdminRecentOrders from '@/features/admin/components/tables/AdminRecentOrders'
import AdminTopProducts from '@/features/admin/components/cards/AdminTopProducts'

const AdminDashboard = () => {
  // Mock data - in real app, this would come from an API
  const stats = {
    totalSales: 45230,
    totalOrders: 128,
    pendingOrders: 12,
    totalCustomers: 453,
    averageOrderValue: 353,
    conversionRate: 3.2,
  }

  const salesTrend = [
    { date: 'Jan 1', sales: 2400, revenue: 2400 },
    { date: 'Jan 2', sales: 1398, revenue: 2210 },
    { date: 'Jan 3', sales: 9800, revenue: 2290 },
    { date: 'Jan 4', sales: 3908, revenue: 2000 },
    { date: 'Jan 5', sales: 4800, revenue: 2181 },
    { date: 'Jan 6', sales: 3800, revenue: 2500 },
    { date: 'Jan 7', sales: 4300, revenue: 2100 },
  ]

  return (
    <div className="p-8 space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome back! Here's what's happening with your store.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <KPICard
          icon={DollarSign}
          label="Total Sales"
          value={`$${stats.totalSales.toLocaleString()}`}
          change={12}
          changeLabel="vs last month"
        />
        <KPICard
          icon={ShoppingCart}
          label="Total Orders"
          value={stats.totalOrders}
          change={8}
          changeLabel="vs last month"
        />
        <KPICard
          icon={Clock}
          label="Pending Orders"
          value={stats.pendingOrders}
          change={-2}
          changeLabel="vs last week"
        />
        <KPICard
          icon={Users}
          label="Customers"
          value={stats.totalCustomers}
          change={15}
          changeLabel="new this month"
        />
        <KPICard
          icon={TrendingUp}
          label="Avg Order Value"
          value={`$${stats.averageOrderValue}`}
          change={5}
          changeLabel="vs last month"
        />
        <KPICard
          icon={Package}
          label="Conversion Rate"
          value={`${stats.conversionRate}%`}
          change={0.5}
          changeLabel="vs last month"
        />
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <div className="lg:col-span-2">
          <AdminSalesChart data={salesTrend} />
        </div>

        {/* Top Products */}
        <AdminTopProducts />
      </div>

      {/* Recent Orders */}
      <AdminRecentOrders />
    </div>
  )
}

export default AdminDashboard
