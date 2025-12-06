'use client'

import { useState } from 'react'

export interface OnboardFormData {
  orgType: string
  name: string
  slug: string
  email: string
  phone: string
  website: string
  address: string
  description: string
  selectedTemplate: string
  customizations: {
    customFields: string
    colorPalette: string
    homepageLayout: string
    additionalModules: string[]
    roleCustomization: string
    storageRequirements: string
    apiIntegrations: string
    additionalDashboards: string
  }
  licenseTier: 'FREE' | 'BASIC' | 'PROFESSIONAL' | 'ENTERPRISE'
  consultationRequested: boolean
  consultationType: 'CALL' | 'EMAIL' | 'NONE'
  adminEmail: string
  adminName: string
  adminPassword: string
  primaryColor: string
  secondaryColor: string
  maxEventsPerYear: number | null
  autoApproveMedia: boolean
  autoApproveEvents: boolean
}

const generateSlug = (name: string) => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function useOnboardForm() {
  const [formData, setFormData] = useState<OnboardFormData>({
    orgType: '',
    name: '',
    slug: '',
    email: '',
    phone: '',
    website: '',
    address: '',
    description: '',
    selectedTemplate: '',
    customizations: {
      customFields: '',
      colorPalette: '',
      homepageLayout: '',
      additionalModules: [],
      roleCustomization: '',
      storageRequirements: '',
      apiIntegrations: '',
      additionalDashboards: '',
    },
    licenseTier: 'FREE',
    consultationRequested: false,
    consultationType: 'NONE',
    adminEmail: '',
    adminName: '',
    adminPassword: '',
    primaryColor: '#3B82F6',
    secondaryColor: '#10B981',
    maxEventsPerYear: null,
    autoApproveMedia: false,
    autoApproveEvents: false,
  })

  const handleInputChange = (field: string, value: any) => {
    if (field.startsWith('customizations.')) {
      const customField = field.replace('customizations.', '')
      setFormData((prev) => ({
        ...prev,
        customizations: {
          ...prev.customizations,
          [customField]: value,
        },
      }))
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }))
    }
  }

  const handleNameChange = (name: string) => {
    handleInputChange('name', name)
    if (!formData.slug || formData.slug === generateSlug(formData.name)) {
      handleInputChange('slug', generateSlug(name))
    }
  }

  return {
    formData,
    setFormData,
    handleInputChange,
    handleNameChange,
  }
}

