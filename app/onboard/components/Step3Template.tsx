'use client'

import { motion } from 'framer-motion'

const TEMPLATES = [
  {
    id: 'NGO_EVENTS_VOLUNTEERS',
    name: 'NGO – Events + Volunteers',
    icon: '📅',
    description: 'Perfect for NGOs managing events and volunteers',
    features: ['Events module', 'Media gallery', 'Announcements', 'Volunteer directory', 'Contact form', 'Reports & documentation'],
    color: 'blue',
  },
  {
    id: 'SCHOOL_INVITATIONS_GALLERY',
    name: 'School – Invitations + Gallery',
    icon: '🏫',
    description: 'Ideal for schools managing events and student participation',
    features: ['School invitations', 'Student tracking', 'Event gallery', 'Announcements', 'Permission forms'],
    color: 'green',
  },
  {
    id: 'SPONSOR_CSR_TRACKING',
    name: 'Sponsor / CSR – Project Tracking',
    icon: '📊',
    description: 'For sponsors and CSR departments tracking projects',
    features: ['Sponsorship dashboard', 'Project progress', 'Donation receipts', 'Event attendance', 'Media proof'],
    color: 'purple',
  },
  {
    id: 'COLLEGE_CLUB_EVENTS',
    name: 'College Club – Events + Members',
    icon: '🎓',
    description: 'Great for college clubs managing events and members',
    features: ['Event creation', 'Member management', 'Media uploads', 'Announcements', 'Certificates module'],
    color: 'orange',
  },
  {
    id: 'GENERIC_MINIMAL',
    name: 'Generic Minimal Setup',
    icon: '⚡',
    description: 'Simple setup with essential features',
    features: ['Public site', 'Media library', 'Contact form'],
    color: 'gray',
  },
]

interface Step3TemplateProps {
  selectedTemplate: string
  onSelect: (template: string) => void
}

export default function Step3Template({ selectedTemplate, onSelect }: Step3TemplateProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center">Choose Your Setup Template</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TEMPLATES.map((template) => (
          <motion.button
            key={template.id}
            type="button"
            onClick={() => onSelect(template.id)}
            className={`p-6 rounded-xl border-2 text-left transition-all ${
              selectedTemplate === template.id
                ? 'border-blue-600 bg-blue-50 shadow-lg'
                : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-start gap-4 mb-3">
              <div className="text-4xl">{template.icon}</div>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1">{template.name}</h3>
                <p className="text-sm text-gray-600">{template.description}</p>
              </div>
              {selectedTemplate === template.id && (
                <div className="text-blue-600 text-xl">✓</div>
              )}
            </div>
            <ul className="text-sm text-gray-600 space-y-1 ml-12">
              {template.features.map((feature, idx) => (
                <li key={idx}>• {feature}</li>
              ))}
            </ul>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

