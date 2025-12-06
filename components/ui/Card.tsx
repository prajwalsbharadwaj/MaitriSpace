import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`
        bg-white rounded-2xl shadow-lg border border-gray-100
        ${hover ? 'hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}


