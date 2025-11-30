'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SwipeableCard } from './SwipeableCard'

interface ExpandableCardProps {
  title: string
  subtitle?: string
  expandedContent: React.ReactNode
  icon?: React.ReactNode
  className?: string
}

/**
 * ExpandableCard - Swipe up to expand contact/team member cards
 * Shows more info like email, phone, role, social links
 */
export function ExpandableCard({
  title,
  subtitle,
  expandedContent,
  icon,
  className = '',
}: ExpandableCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <SwipeableCard
      onSwipeUp={() => setIsExpanded(!isExpanded)}
      className={`bg-white rounded-xl shadow-md overflow-hidden ${className}`}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start gap-4">
          {icon && (
            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-xl">
              {icon}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-gray-900 truncate">{title}</h3>
            {subtitle && (
              <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
            )}
          </div>
          <motion.button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex-shrink-0 p-2 text-gray-400 hover:text-gray-600 transition-colors"
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.button>
        </div>

        {/* Expanded Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 pt-4 border-t border-gray-200"
            >
              {expandedContent}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Swipe Hint */}
        {!isExpanded && (
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
            <span>Swipe up for more</span>
          </div>
        )}
      </div>
    </SwipeableCard>
  )
}

