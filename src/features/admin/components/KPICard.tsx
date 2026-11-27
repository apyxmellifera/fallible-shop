import type { LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui'

interface KPICardProps {
  icon: LucideIcon
  label: string
  value: string | number
  change?: number
  changeLabel?: string
}

const KPICard = ({ icon: Icon, label, value, change, changeLabel }: KPICardProps) => {
  const isPositive = change !== undefined && change >= 0

  return (
    <Card className="bg-gray-800 border-gray-700 hover:border-gray-600">
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 bg-blue-600 bg-opacity-20 rounded-lg flex items-center justify-center">
          <Icon className="h-5 w-5 text-blue-400" />
        </div>
        {change !== undefined && (
          <span
            className={`text-xs font-semibold px-2 py-1 rounded ${
              isPositive
                ? 'bg-green-500 bg-opacity-20 text-green-400'
                : 'bg-red-500 bg-opacity-20 text-red-400'
            }`}
          >
            {isPositive ? '+' : ''}{change}%
          </span>
        )}
      </div>

      <h3 className="text-gray-400 text-sm font-medium mb-2">{label}</h3>
      <p className="text-2xl font-bold text-white mb-1">{value}</p>
      {changeLabel && <p className="text-xs text-gray-500">{changeLabel}</p>}
    </Card>
  )
}

export default KPICard