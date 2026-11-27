// src/components/layouts/PageHeader.tsx

import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

interface PageHeaderProps {
  title: string
  description?: ReactNode
  meta?: ReactNode
  backTo?: string
  backLabel?: string
  action?: ReactNode
}

// Shared page heading: optional back link, title, description, and an optional action.
// Stacks on phones. The action sits to the right of the title from sm: up.
const PageHeader = ({
  title,
  description,
  meta,
  backTo,
  backLabel = 'Back to Shop',
  action,
}: PageHeaderProps) => {
  return (
    <header className="mb-6">
      {backTo && (
        <Link
          to={backTo}
          className="inline-flex items-center gap-2 hover-link mb-4 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {backLabel}
        </Link>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-primary mb-2 wrap-break-word">{title}</h1>
          {description && <p className="text-tertiary">{description}</p>}
          {meta && <div className="text-tertiary mt-1">{meta}</div>}
        </div>

        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  )
}

export default PageHeader