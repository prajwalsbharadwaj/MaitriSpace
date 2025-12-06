'use client'

import { motion } from 'framer-motion'

const ORG_TYPES = [
  { id: 'NGO_TRUST_FOUNDATION', label: 'NGO / Trust / Foundation', icon: '🏛️', description: 'Non-profit organizations, trusts, and foundations' },
  { id: 'SCHOOL_EDUCATIONAL', label: 'School / Educational Institution', icon: '🏫', description: 'Schools, colleges, and educational organizations' },
  { id: 'SPONSOR_DONOR', label: 'Sponsor / Donor Organization', icon: '💰', description: 'Organizations focused on sponsorship and donations' },
  { id: 'CORPORATE_CSR', label: 'Corporate CSR Department', icon: '🏢', description: 'Corporate social responsibility departments' },
  { id: 'COLLEGE_CLUB_YOUTH', label: 'College Club / Youth Group', icon: '👥', description: 'College clubs and youth organizations' },
  { id: 'EVENT_PARTNER', label: 'Event Partner', icon: '🎪', description: 'Event management and partnership organizations' },
  { id: 'COMMUNITY_GROUP', label: 'Community Group', icon: '🌍', description: 'Local community groups and associations' },
]

interface Step1OrgTypeProps {
  orgType: string
  onSelect: (orgType: string) => void
}

export default function Step1OrgType({ orgType, onSelect }: Step1OrgTypeProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center">What type of organization are you?</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ORG_TYPES.map((type) => (
          <motion.button
            key={type.id}
            type="button"
            onClick={() => onSelect(type.id)}
            className={`p-6 rounded-xl border-2 text-left transition-all ${
              orgType === type.id
                ? 'border-blue-600 bg-blue-50 shadow-lg'
                : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl">{type.icon}</div>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1">{type.label}</h3>
                <p className="text-sm text-gray-600">{type.description}</p>
              </div>
              {orgType === type.id && (
                <div className="text-blue-600 text-xl">✓</div>
              )}
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

