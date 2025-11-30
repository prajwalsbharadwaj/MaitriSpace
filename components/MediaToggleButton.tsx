'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface MediaToggleButtonProps {
  mediaId: string
  currentVisible: boolean
}

export default function MediaToggleButton({
  mediaId,
  currentVisible,
}: MediaToggleButtonProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleToggle = async () => {
    setLoading(true)

    try {
      const response = await fetch(`/api/media/${mediaId}/toggle`, {
        method: 'PATCH',
      })

      const data = await response.json()

      if (!response.ok) {
        alert(data.error || 'Failed to update media')
        return
      }

      router.refresh()
    } catch (error) {
      alert('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`text-xs px-2 py-1 rounded ${
        currentVisible
          ? 'bg-green-100 text-green-800 hover:bg-green-200'
          : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
      } disabled:opacity-50`}
    >
      {loading
        ? '...'
        : currentVisible
        ? '✓ Visible'
        : 'Hidden'}
    </button>
  )
}

