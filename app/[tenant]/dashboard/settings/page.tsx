'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Image from 'next/image'

export default function TenantSettingsPage() {
  const params = useParams()
  const router = useRouter()
  const { data: session } = useSession()
  const tenant = params.tenant as string

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [config, setConfig] = useState<any>(null)
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (session?.user?.organizationId) {
      fetchConfig()
    }
  }, [session, tenant])

  const fetchConfig = async () => {
    if (!session?.user?.organizationId) return
    
    try {
      const response = await fetch(`/api/organizations/${session.user.organizationId}/config`)
      const data = await response.json()
      
      if (data.success) {
        setConfig(data.data)
        if (data.data.logoUrl) {
          setLogoPreview(data.data.logoUrl)
        }
      }
    } catch (err) {
      setError('Failed to load configuration')
    } finally {
      setLoading(false)
    }
  }

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setLogoFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setLogoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const uploadLogo = async () => {
    if (!logoFile) return

    setSaving(true)
    setError('')
    setSuccess('')

    try {
      // Convert to base64 or upload to Cloudinary
      // For now, we'll use base64 (in production, use Cloudinary)
      const reader = new FileReader()
      reader.onloadend = async () => {
        const base64 = reader.result as string

        if (!session?.user?.organizationId) {
          setError('Session expired. Please login again.')
          setSaving(false)
          return
        }

        const response = await fetch(`/api/organizations/${session.user.organizationId}/logo`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ logoUrl: base64 }),
        })

        const data = await response.json()

        if (data.success) {
          setSuccess('Logo updated successfully!')
          setLogoFile(null)
          fetchConfig()
        } else {
          setError(data.error || 'Failed to upload logo')
        }
        setSaving(false)
      }
      reader.readAsDataURL(logoFile)
    } catch (err) {
      setError('Failed to upload logo')
      setSaving(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    setError('')
    setSuccess('')

    if (!session?.user?.organizationId) {
      setError('Session expired. Please login again.')
      return
    }

    try {
      const response = await fetch(`/api/organizations/${session.user.organizationId}/config`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(config),
      })

      const data = await response.json()

      if (data.success) {
        setSuccess('Settings saved successfully!')
        setConfig(data.data)
      } else {
        setError(data.error || 'Failed to save settings')
      }
    } catch (err) {
      setError('Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Organization Settings</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
          {success}
        </div>
      )}

      {/* Logo Upload Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Organization Logo</h2>
        
        <div className="space-y-4">
          {logoPreview && (
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Current Logo:</p>
              <div className="relative w-48 h-32 border rounded-lg overflow-hidden">
                <Image
                  src={logoPreview}
                  alt="Organization Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload New Logo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            <p className="mt-1 text-sm text-gray-500">
              Recommended: PNG or JPG, max 2MB
            </p>
          </div>

          {logoFile && (
            <button
              onClick={uploadLogo}
              disabled={saving}
              className="btn-primary disabled:opacity-50"
            >
              {saving ? 'Uploading...' : 'Upload Logo'}
            </button>
          )}
        </div>
      </div>

      {/* Branding Settings */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Branding</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Primary Brand Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={config?.primaryColor || '#3B82F6'}
                onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={config?.primaryColor || '#3B82F6'}
                onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg font-mono text-sm"
                placeholder="#3B82F6"
              />
            </div>
            <p className="text-sm text-gray-500 mt-2">This color will be used in your organization&apos;s branding and public site.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Secondary Brand Color (optional)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={config?.secondaryColor || '#10B981'}
                onChange={(e) => setConfig({ ...config, secondaryColor: e.target.value })}
                className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={config?.secondaryColor || '#10B981'}
                onChange={(e) => setConfig({ ...config, secondaryColor: e.target.value })}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg font-mono text-sm"
                placeholder="#10B981"
              />
            </div>
            <p className="text-sm text-gray-500 mt-2">Used for gradients and accent elements on your public site.</p>
          </div>
        </div>
      </div>

      {/* Limits Settings */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Limits & Quotas</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Maximum Events Per Year
            </label>
            <input
              type="number"
              min="1"
              value={config?.maxEventsPerYear || ''}
              onChange={(e) => setConfig({ ...config, maxEventsPerYear: e.target.value ? parseInt(e.target.value) : null })}
              className="px-4 py-2 border border-gray-300 rounded-lg w-32"
              placeholder="Leave empty for unlimited"
            />
            <p className="text-sm text-gray-500 mt-2">Set a limit on how many events can be created per year. Leave empty for unlimited (requires higher license tier).</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Maximum Sessions Per Event
            </label>
            <input
              type="number"
              min="1"
              value={config?.maxSessionsPerEvent || 10}
              onChange={(e) => setConfig({ ...config, maxSessionsPerEvent: parseInt(e.target.value) })}
              className="px-4 py-2 border border-gray-300 rounded-lg w-32"
            />
            <p className="text-sm text-gray-500 mt-2">Maximum number of sessions or workshops that can be added to a single event.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Maximum Media Files Per Event
            </label>
            <input
              type="number"
              min="1"
              value={config?.maxMediaPerEvent || 50}
              onChange={(e) => setConfig({ ...config, maxMediaPerEvent: parseInt(e.target.value) })}
              className="px-4 py-2 border border-gray-300 rounded-lg w-32"
            />
            <p className="text-sm text-gray-500 mt-2">Maximum number of photos and videos that can be uploaded for each event.</p>
          </div>
        </div>
      </div>

      {/* Feature Flags */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Features</h2>
        
        <div className="space-y-4">
          <label className="flex items-start p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <input
              type="checkbox"
              checked={config?.autoApproveMedia || false}
              onChange={(e) => setConfig({ ...config, autoApproveMedia: e.target.checked })}
              className="mr-3 mt-1"
            />
            <div>
              <span className="font-medium">Auto-approve media uploads</span>
              <p className="text-sm text-gray-500 mt-1">Media files will be visible immediately without requiring admin approval.</p>
            </div>
          </label>

          <label className="flex items-start p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <input
              type="checkbox"
              checked={config?.autoApproveEvents || false}
              onChange={(e) => setConfig({ ...config, autoApproveEvents: e.target.checked })}
              className="mr-3 mt-1"
            />
            <div>
              <span className="font-medium">Auto-approve events</span>
              <p className="text-sm text-gray-500 mt-1">Events will be published immediately without requiring admin review.</p>
            </div>
          </label>

          <label className="flex items-start p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <input
              type="checkbox"
              checked={config?.enableRegistrations !== false}
              onChange={(e) => setConfig({ ...config, enableRegistrations: e.target.checked })}
              className="mr-3 mt-1"
            />
            <div>
              <span className="font-medium">Enable event registrations</span>
              <p className="text-sm text-gray-500 mt-1">Allow community members to register for your events.</p>
            </div>
          </label>

          <label className="flex items-start p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <input
              type="checkbox"
              checked={config?.enableVolunteers !== false}
              onChange={(e) => setConfig({ ...config, enableVolunteers: e.target.checked })}
              className="mr-3 mt-1"
            />
            <div>
              <span className="font-medium">Enable volunteer management</span>
              <p className="text-sm text-gray-500 mt-1">Manage and coordinate volunteers for your events and programs.</p>
            </div>
          </label>

          <label className="flex items-start p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <input
              type="checkbox"
              checked={config?.enableSchools !== false}
              onChange={(e) => setConfig({ ...config, enableSchools: e.target.checked })}
              className="mr-3 mt-1"
            />
            <div>
              <span className="font-medium">Enable school partnerships</span>
              <p className="text-sm text-gray-500 mt-1">Connect and collaborate with educational institutions.</p>
            </div>
          </label>

          <label className="flex items-start p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <input
              type="checkbox"
              checked={config?.enableAnalytics !== false}
              onChange={(e) => setConfig({ ...config, enableAnalytics: e.target.checked })}
              className="mr-3 mt-1"
            />
            <div>
              <span className="font-medium">Enable analytics dashboard</span>
              <p className="text-sm text-gray-500 mt-1">Track event attendance, engagement metrics, and platform usage statistics.</p>
            </div>
          </label>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-primary disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>
    </div>
  )
}

