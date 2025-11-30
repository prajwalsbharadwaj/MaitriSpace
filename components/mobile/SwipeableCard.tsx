'use client'

import { useState, useRef } from 'react'
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion'

interface SwipeableCardProps {
  children: React.ReactNode
  onSwipeLeft?: () => void
  onSwipeRight?: () => void
  onSwipeUp?: () => void
  onSwipeDown?: () => void
  onLongPress?: () => void
  onDoubleTap?: () => void
  className?: string
}

/**
 * SwipeableCard - Mobile-friendly card with swipe gestures
 * Supports: swipe left/right/up/down, long-press, double-tap
 */
export function SwipeableCard({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  onLongPress,
  onDoubleTap,
  className = '',
}: SwipeableCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const longPressTimer = useRef<NodeJS.Timeout | null>(null)
  const lastTap = useRef<number>(0)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotate = useTransform(x, [-200, 200], [-25, 25])
  const opacity = useTransform(x, [-200, 0, 200], [0, 1, 0])

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 100

    if (Math.abs(info.offset.x) > threshold) {
      if (info.offset.x > 0) {
        onSwipeRight?.()
      } else {
        onSwipeLeft?.()
      }
    } else if (Math.abs(info.offset.y) > threshold) {
      if (info.offset.y > 0) {
        onSwipeDown?.()
      } else {
        onSwipeUp?.()
        setIsExpanded(!isExpanded)
      }
    }

    // Reset position
    x.set(0)
    y.set(0)
  }

  const handleTouchStart = () => {
    if (onLongPress) {
      longPressTimer.current = setTimeout(() => {
        onLongPress()
      }, 500) // 500ms for long press
    }
  }

  const handleTouchEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current)
      longPressTimer.current = null
    }
  }

  const handleDoubleTap = () => {
    const now = Date.now()
    const DOUBLE_TAP_DELAY = 300

    if (now - lastTap.current < DOUBLE_TAP_DELAY) {
      onDoubleTap?.()
      lastTap.current = 0
    } else {
      lastTap.current = now
    }
  }

  return (
    <motion.div
      className={className}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      style={{ x, y, rotate, opacity }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTap={handleDoubleTap}
      animate={{
        scale: isExpanded ? 1.02 : 1,
        height: isExpanded ? 'auto' : 'auto',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {children}
    </motion.div>
  )
}

