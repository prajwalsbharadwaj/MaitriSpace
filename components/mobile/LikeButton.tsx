'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface LikeButtonProps {
  isLiked: boolean
  onToggle: () => void
  count?: number
  size?: 'sm' | 'md' | 'lg'
}

/**
 * LikeButton - Double-tap to like/bookmark
 * Smooth animations and visual feedback
 */
export function LikeButton({
  isLiked,
  onToggle,
  count,
  size = 'md',
}: LikeButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  }

  const handleDoubleTap = () => {
    if (!isLiked) {
      setIsAnimating(true)
      onToggle()
      setTimeout(() => setIsAnimating(false), 600)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <motion.button
        onDoubleClick={handleDoubleTap}
        onClick={onToggle}
        className={`relative ${sizeClasses[size]} flex items-center justify-center rounded-full transition-colors ${
          isLiked ? 'text-red-500' : 'text-gray-400 hover:text-gray-600'
        }`}
        whileTap={{ scale: 0.9 }}
      >
        {/* Heart Icon */}
        <motion.svg
          className="w-full h-full"
          fill={isLiked ? 'currentColor' : 'none'}
          stroke="currentColor"
          viewBox="0 0 24 24"
          animate={{
            scale: isAnimating ? [1, 1.3, 1] : 1,
          }}
          transition={{ duration: 0.3 }}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </motion.svg>

        {/* Ripple Effect on Double Tap */}
        {isAnimating && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-red-500"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
      </motion.button>

      {count !== undefined && (
        <span className="text-sm font-medium text-gray-600">{count}</span>
      )}
    </div>
  )
}

