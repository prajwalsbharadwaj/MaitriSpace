'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import type { TenantContext as TenantContextType } from '@/lib/tenant'

interface TenantContextValue {
  tenant: TenantContextType | null
  loading: boolean
  error: string | null
}

const TenantContext = createContext<TenantContextValue>({
  tenant: null,
  loading: true,
  error: null,
})

export function TenantProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession()
  const [tenant, setTenant] = useState<TenantContextType | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadTenant() {
      if (status === 'loading') {
        return
      }

      if (!session?.user?.organizationId) {
        setLoading(false)
        return
      }

      try {
        const response = await fetch(`/api/organizations/${session.user.organizationId}`)
        
        if (!response.ok) {
          throw new Error(`Failed to load tenant context: ${response.status}`)
        }
        
        const data = await response.json()
        
        if (data.success && data.data) {
          const tenantData = {
            organizationId: data.data.organizationId,
            organization: data.data.organization,
            config: data.data.config,
          }
          setTenant(tenantData as TenantContextType)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load tenant')
      } finally {
        setLoading(false)
      }
    }

    loadTenant()
  }, [session, status])

  return (
    <TenantContext.Provider value={{ tenant, loading, error }}>
      {children}
    </TenantContext.Provider>
  )
}

export function useTenant() {
  const context = useContext(TenantContext)
  if (!context) {
    throw new Error('useTenant must be used within TenantProvider')
  }
  return context
}


