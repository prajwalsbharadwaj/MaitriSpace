import type { OnboardFormData } from '../hooks/useOnboardForm'

export function validateStep(stepNum: number, formData: OnboardFormData): { valid: boolean; error?: string } {
  switch (stepNum) {
    case 1:
      if (!formData.orgType) {
        return { valid: false, error: 'Please select an organization type' }
      }
      return { valid: true }

    case 2:
      if (!formData.name.trim()) {
        return { valid: false, error: 'Organization name is required' }
      }
      if (!formData.slug.trim()) {
        return { valid: false, error: 'URL slug is required' }
      }
      if (!/^[a-z0-9-]+$/.test(formData.slug)) {
        return { valid: false, error: 'Slug must contain only lowercase letters, numbers, and hyphens' }
      }
      if (!formData.email.trim()) {
        return { valid: false, error: 'Email is required' }
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        return { valid: false, error: 'Please enter a valid email address' }
      }
      return { valid: true }

    case 3:
      if (!formData.selectedTemplate) {
        return { valid: false, error: 'Please select a template' }
      }
      return { valid: true }

    case 7:
      if (!formData.adminEmail.trim()) {
        return { valid: false, error: 'Admin email is required' }
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.adminEmail)) {
        return { valid: false, error: 'Please enter a valid email address' }
      }
      if (!formData.adminName.trim()) {
        return { valid: false, error: 'Admin name is required' }
      }
      if (!formData.adminPassword || formData.adminPassword.length < 6) {
        return { valid: false, error: 'Password must be at least 6 characters' }
      }
      return { valid: true }

    default:
      return { valid: true }
  }
}

