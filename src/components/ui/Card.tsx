// src/components/ui/Card.tsx

import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  bordered?: boolean
  hover?: boolean
  as?: 'div' | 'article' | 'section'
}

const Card = ({
  children,
  bordered = false,
  hover = false,
  as: Component = 'div',
  className = '',
  ...props
}: CardProps) => {
  const baseClass = bordered ? 'card-bordered' : 'card-base'
  const hoverClass = hover ? 'card-hover' : ''
  const combinedClassName = `${baseClass} ${hoverClass} ${className}`.trim()

  return (
    <Component className={combinedClassName} {...props}>
      {children}
    </Component>
  )
}

export default Card