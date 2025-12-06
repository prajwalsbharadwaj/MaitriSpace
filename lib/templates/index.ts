/**
 * Configurable Templates System
 * Templates define default modules, features, and settings for different organization types
 */

export interface TemplateConfig {
  id: string
  name: string
  description: string
  orgTypes: string[]
  modules: {
    events: boolean
    media: boolean
    volunteers: boolean
    donations: boolean
    announcements: boolean
    forms: boolean
    reports: boolean
    schools: boolean
  }
  defaultSettings: {
    primaryColor: string
    secondaryColor: string
    autoApproveMedia: boolean
    autoApproveEvents: boolean
    maxEventsPerYear: number | null
  }
  features: string[]
}

export const TEMPLATES: Record<string, TemplateConfig> = {
  NGO_EVENTS_VOLUNTEERS: {
    id: 'NGO_EVENTS_VOLUNTEERS',
    name: 'NGO – Events + Volunteers',
    description: 'Perfect for NGOs managing events and volunteers',
    orgTypes: ['NGO_TRUST_FOUNDATION', 'COMMUNITY_GROUP'],
    modules: {
      events: true,
      media: true,
      volunteers: true,
      donations: true,
      announcements: true,
      forms: true,
      reports: true,
      schools: false,
    },
    defaultSettings: {
      primaryColor: '#3B82F6',
      secondaryColor: '#10B981',
      autoApproveMedia: false,
      autoApproveEvents: false,
      maxEventsPerYear: null,
    },
    features: [
      'Event creation and management',
      'Volunteer directory',
      'Media gallery',
      'Announcements',
      'Contact forms',
      'Reports & documentation',
    ],
  },
  SCHOOL_INVITATIONS_GALLERY: {
    id: 'SCHOOL_INVITATIONS_GALLERY',
    name: 'School – Invitations + Gallery',
    description: 'Ideal for schools managing events and student participation',
    orgTypes: ['SCHOOL_EDUCATIONAL'],
    modules: {
      events: true,
      media: true,
      volunteers: false,
      donations: false,
      announcements: true,
      forms: true,
      reports: true,
      schools: true,
    },
    defaultSettings: {
      primaryColor: '#10B981',
      secondaryColor: '#3B82F6',
      autoApproveMedia: true,
      autoApproveEvents: true,
      maxEventsPerYear: 12,
    },
    features: [
      'School invitations',
      'Student tracking',
      'Event gallery',
      'Announcements',
      'Permission forms',
    ],
  },
  SPONSOR_CSR_TRACKING: {
    id: 'SPONSOR_CSR_TRACKING',
    name: 'Sponsor / CSR – Project Tracking',
    description: 'For sponsors and CSR departments tracking projects',
    orgTypes: ['SPONSOR_DONOR', 'CORPORATE_CSR'],
    modules: {
      events: true,
      media: true,
      volunteers: false,
      donations: true,
      announcements: true,
      forms: false,
      reports: true,
      schools: false,
    },
    defaultSettings: {
      primaryColor: '#8B5CF6',
      secondaryColor: '#EC4899',
      autoApproveMedia: true,
      autoApproveEvents: true,
      maxEventsPerYear: null,
    },
    features: [
      'Sponsorship dashboard',
      'Project progress',
      'Donation receipts',
      'Event attendance',
      'Media proof',
    ],
  },
  COLLEGE_CLUB_EVENTS: {
    id: 'COLLEGE_CLUB_EVENTS',
    name: 'College Club – Events + Members',
    description: 'Great for college clubs managing events and members',
    orgTypes: ['COLLEGE_CLUB_YOUTH'],
    modules: {
      events: true,
      media: true,
      volunteers: true,
      donations: false,
      announcements: true,
      forms: true,
      reports: false,
      schools: false,
    },
    defaultSettings: {
      primaryColor: '#F59E0B',
      secondaryColor: '#EF4444',
      autoApproveMedia: false,
      autoApproveEvents: false,
      maxEventsPerYear: 20,
    },
    features: [
      'Event creation',
      'Member management',
      'Media uploads',
      'Announcements',
      'Certificates module',
    ],
  },
  GENERIC_MINIMAL: {
    id: 'GENERIC_MINIMAL',
    name: 'Generic Minimal Setup',
    description: 'Simple setup with essential features',
    orgTypes: ['EVENT_PARTNER', 'COMMUNITY_GROUP'],
    modules: {
      events: true,
      media: true,
      volunteers: false,
      donations: false,
      announcements: false,
      forms: true,
      reports: false,
      schools: false,
    },
    defaultSettings: {
      primaryColor: '#6B7280',
      secondaryColor: '#9CA3AF',
      autoApproveMedia: true,
      autoApproveEvents: true,
      maxEventsPerYear: 10,
    },
    features: [
      'Public site',
      'Media library',
      'Contact form',
    ],
  },
}

/**
 * Get template by ID
 */
export function getTemplate(templateId: string): TemplateConfig | null {
  return TEMPLATES[templateId] || null
}

/**
 * Get recommended templates for organization type
 */
export function getRecommendedTemplates(orgType: string): TemplateConfig[] {
  return Object.values(TEMPLATES).filter(template =>
    template.orgTypes.includes(orgType)
  )
}

/**
 * Apply template settings to organization config
 */
export function applyTemplateSettings(template: TemplateConfig) {
  return {
    ...template.defaultSettings,
    enabledModules: template.modules,
  }
}


