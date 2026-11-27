import type { ReactNode } from 'react'
import { Card } from '@/components/ui'

interface SettingsSectionProps {
  title: string
  description?: string
  children: ReactNode
}

const SettingsSection = ({ title, description, children }: SettingsSectionProps) => {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-white">{title}</h2>
          {description && <p className="text-sm text-gray-400 mt-1">{description}</p>}
        </div>
        {children}
      </div>
    </Card>
  )
}

export default SettingsSection
