'use client'

interface RoleSelectorProps {
  userId: string
  currentRole: string
}

export default function RoleSelector({ userId, currentRole }: RoleSelectorProps) {
  const handleRoleChange = async (newRole: string) => {
    try {
      const response = await fetch('/api/auth/assign-role', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, role: newRole }),
      })

      if (response.ok) {
        window.location.reload()
      } else {
        const data = await response.json()
        alert(data.error || 'Failed to update role')
      }
    } catch (error) {
      alert('An error occurred')
    }
  }

  return (
    <select
      value={currentRole}
      onChange={(e) => handleRoleChange(e.target.value)}
      className="text-sm border border-gray-300 rounded px-2 py-1"
    >
      <option value="ADMIN">ADMIN</option>
      <option value="ORGANIZER">ORGANIZER</option>
      <option value="CONTRIBUTOR">CONTRIBUTOR</option>
      <option value="SCHOOL">SCHOOL</option>
    </select>
  )
}

