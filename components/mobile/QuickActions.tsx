'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface QuickAction {
  label: string
  icon: React.ReactNode
  onClick: () => void
  variant?: 'default' | 'danger'
}

interface QuickActionsProps {
  actions: QuickAction[]
  isOpen: boolean
  onClose: () => void
}

/**
 * QuickActions - Long-press menu for quick actions
 * Edit, Share, Delete, Mark Featured, etc.
 */
export function QuickActions({ actions, isOpen, onClose }: QuickActionsProps) {
  if (!isOpen) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Actions Menu */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-50 p-6 pb-safe"
          >
            <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6" />

            <div className="space-y-2">
              {actions.map((action, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    action.onClick()
                    onClose()
                  }}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl transition-colors ${
                    action.variant === 'danger'
                      ? 'text-red-600 hover:bg-red-50'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex-shrink-0">{action.icon}</div>
                  <span className="font-medium">{action.label}</span>
                </motion.button>
              ))}
            </div>

            <motion.button
              onClick={onClose}
              className="w-full mt-4 p-4 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
            >
              Cancel
            </motion.button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

