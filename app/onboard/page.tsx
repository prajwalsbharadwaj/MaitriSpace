'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { StepIndicator } from '@/components/VisualGuide'

// Organization Types
const ORG_TYPES = [
  { id: 'NGO_TRUST_FOUNDATION', label: 'NGO / Trust / Foundation', icon: '🏛️', description: 'Non-profit organizations, trusts, and foundations' },
  { id: 'SCHOOL_EDUCATIONAL', label: 'School / Educational Institution', icon: '🏫', description: 'Schools, colleges, and educational organizations' },
  { id: 'SPONSOR_DONOR', label: 'Sponsor / Donor Organization', icon: '💰', description: 'Organizations focused on sponsorship and donations' },
  { id: 'CORPORATE_CSR', label: 'Corporate CSR Department', icon: '🏢', description: 'Corporate social responsibility departments' },
  { id: 'COLLEGE_CLUB_YOUTH', label: 'College Club / Youth Group', icon: '👥', description: 'College clubs and youth organizations' },
  { id: 'EVENT_PARTNER', label: 'Event Partner', icon: '🎪', description: 'Event management and partnership organizations' },
  { id: 'COMMUNITY_GROUP', label: 'Community Group', icon: '🌍', description: 'Local community groups and associations' },
]

// Setup Templates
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

// Pricing Tiers
const PRICING_TIERS = [
  {
    tier: 'FREE',
    name: 'Free',
    price: 0,
    currency: '₹',
    period: 'year',
    storage: '2GB',
    views: '5,000 monthly',
    features: ['Basic modules', 'Community support', 'Standard templates'],
    popular: false,
  },
  {
    tier: 'BASIC',
    name: 'Starter',
    price: 2999,
    currency: '₹',
    period: 'year',
    storage: '10GB',
    views: '50,000 monthly',
    features: ['All standard modules', 'Email support', 'Custom branding', 'Analytics'],
    popular: true,
  },
  {
    tier: 'PROFESSIONAL',
    name: 'Growth',
    price: 11999,
    currency: '₹',
    period: 'year',
    storage: '50GB',
    views: '500,000 monthly',
    features: ['Advanced modules', 'Priority support', 'Volunteer analytics', 'PDF reports', 'API access'],
    popular: false,
  },
  {
    tier: 'ENTERPRISE',
    name: 'Enterprise',
    price: null,
    currency: '₹',
    period: 'year',
    storage: 'Unlimited',
    views: 'Unlimited',
    features: ['Custom integrations', 'Dedicated consultant', 'SLA guarantee', 'Custom modules', 'White-label'],
    popular: false,
  },
]

export default function OnboardPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    // Step 1: Organization Type
    orgType: '',
    
    // Step 2: Organization Details
    name: '',
    slug: '',
    email: '',
    phone: '',
    website: '',
    address: '',
    description: '',
    
    // Step 3: Template Selection
    selectedTemplate: '',
    
    // Step 4: Customization Requests
    customizations: {
      customFields: '',
      colorPalette: '',
      homepageLayout: '',
      additionalModules: [] as string[],
      roleCustomization: '',
      storageRequirements: '',
      apiIntegrations: '',
      additionalDashboards: '',
    },
    
    // Step 5: License Selection
    licenseTier: 'FREE' as LicenseTier,
    
    // Step 6: Consultation
    consultationRequested: false,
    consultationType: 'NONE' as 'CALL' | 'EMAIL' | 'NONE',
    
    // Step 7: Admin User
    adminEmail: '',
    adminName: '',
    adminPassword: '',
    
    // Step 8: Settings
    primaryColor: '#3B82F6',
    secondaryColor: '#10B981',
    maxEventsPerYear: null as number | null,
    autoApproveMedia: false,
    autoApproveEvents: false,
  })

  const totalSteps = 8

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

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  }

  const handleNameChange = (name: string) => {
    handleInputChange('name', name)
    if (!formData.slug || formData.slug === generateSlug(formData.name)) {
      handleInputChange('slug', generateSlug(name))
    }
  }

  const validateStep = (stepNum: number): boolean => {
    setError('')
    
    switch (stepNum) {
      case 1:
        if (!formData.orgType) {
          setError('Please select your organization type')
          return false
        }
        return true
        
      case 2:
        if (!formData.name.trim()) {
          setError('Organization name is required')
          return false
        }
        if (!formData.slug.trim()) {
          setError('Organization slug is required')
          return false
        }
        if (!/^[a-z0-9-]+$/.test(formData.slug)) {
          setError('Slug can only contain lowercase letters, numbers, and hyphens')
          return false
        }
        if (!formData.email.trim() || !formData.email.includes('@')) {
          setError('Valid email is required')
          return false
        }
        return true
        
      case 3:
        if (!formData.selectedTemplate) {
          setError('Please select a setup template')
          return false
        }
        return true
        
      case 5:
        if (!formData.licenseTier) {
          setError('Please select a license tier')
          return false
        }
        return true
        
      case 7:
        if (!formData.adminEmail.trim() || !formData.adminEmail.includes('@')) {
          setError('Valid admin email is required')
          return false
        }
        if (!formData.adminName.trim()) {
          setError('Admin name is required')
          return false
        }
        if (!formData.adminPassword || formData.adminPassword.length < 6) {
          setError('Password must be at least 6 characters')
          return false
        }
        return true
        
      default:
        return true
    }
  }

  const handleNext = () => {
    if (!validateStep(step)) return
    if (step < totalSteps) {
      setStep(step + 1)
    }
  }

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateStep(step)) return
    
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/organizations/onboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          consultationRequested: formData.consultationType !== 'NONE',
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Failed to create organization')
        return
      }

      // Success - redirect to login
      router.push(`/login?org=${formData.slug}&message=Organization created successfully! Please sign in.`)
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getStepTitle = () => {
    const titles = [
      'Organization Type',
      'Organization Details',
      'Choose Template',
      'Customization',
      'Select License',
      'Consultation',
      'Admin Account',
      'Final Settings',
    ]
    return titles[step - 1] || 'Setup'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Welcome to MaitriSpace
          </h1>
          <p className="text-lg text-gray-600">
            Let's set up your organization in just a few steps
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <StepIndicator
            currentStep={step}
            totalSteps={totalSteps}
            labels={['Type', 'Details', 'Template', 'Customize', 'License', 'Consult', 'Admin', 'Settings']}
          />
        </div>

        {/* Main Card */}
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
        >
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {getStepTitle()}
            </h2>
            <p className="text-gray-600">
              Step {step} of {totalSteps}
            </p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded mb-6"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={step === totalSteps ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>
            <AnimatePresence mode="wait">
              {/* Step 1: Organization Type */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <p className="text-gray-600 mb-6">
                    Select the type that best describes your organization. This helps us customize your experience.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {ORG_TYPES.map((type) => (
                      <motion.button
                        key={type.id}
                        type="button"
                        onClick={() => handleInputChange('orgType', type.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-6 rounded-xl border-2 text-left transition-all ${
                          formData.orgType === type.id
                            ? 'border-blue-500 bg-blue-50 shadow-md'
                            : 'border-gray-200 hover:border-gray-300 bg-white'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <span className="text-4xl">{type.icon}</span>
                          <div className="flex-1">
                            <h3 className="font-bold text-lg text-gray-900 mb-1">{type.label}</h3>
                            <p className="text-sm text-gray-600">{type.description}</p>
                          </div>
                          {formData.orgType === type.id && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center"
                            >
                              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </motion.div>
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 2: Organization Details */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Organization Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      value={formData.name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      placeholder="e.g., Green Earth Foundation"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      URL Slug *
                    </label>
                    <input
                      type="text"
                      required
                      pattern="[a-z0-9-]+"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition font-mono"
                      value={formData.slug}
                      onChange={(e) => handleInputChange('slug', e.target.value.toLowerCase())}
                      placeholder="greenearth"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Your site: <span className="font-mono text-blue-600">maitriSpace.com/{formData.slug || 'your-slug'}/public</span>
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Contact Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="contact@organization.org"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+91 9876543210"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Website
                      </label>
                      <input
                        type="url"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        value={formData.website}
                        onChange={(e) => handleInputChange('website', e.target.value)}
                        placeholder="https://organization.org"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Address
                    </label>
                    <textarea
                      rows={2}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="Organization address"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Describe your organization's mission and impact..."
                    />
                  </div>
                </motion.div>
              )}

              {/* Step 3: Template Selection */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <p className="text-gray-600 mb-6">
                    Choose a setup template that matches your needs. You can customize everything later.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {TEMPLATES.map((template) => (
                      <motion.button
                        key={template.id}
                        type="button"
                        onClick={() => handleInputChange('selectedTemplate', template.id)}
                        whileHover={{ scale: 1.02, y: -4 }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-6 rounded-2xl border-2 text-left transition-all ${
                          formData.selectedTemplate === template.id
                            ? `border-${template.color}-500 bg-${template.color}-50 shadow-lg`
                            : 'border-gray-200 hover:border-gray-300 bg-white hover:shadow-md'
                        }`}
                      >
                        <div className="flex items-start gap-4 mb-4">
                          <span className="text-5xl">{template.icon}</span>
                          <div className="flex-1">
                            <h3 className="font-bold text-xl text-gray-900 mb-1">{template.name}</h3>
                            <p className="text-sm text-gray-600">{template.description}</p>
                          </div>
                          {formData.selectedTemplate === template.id && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className={`w-8 h-8 bg-${template.color}-500 rounded-full flex items-center justify-center`}
                            >
                              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </motion.div>
                          )}
                        </div>
                        <ul className="space-y-2">
                          {template.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                              <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 4: Customization */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <p className="text-gray-600 mb-6">
                    Tell us about any special requirements. These are optional and can be configured later.
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Custom Fields Needed
                      </label>
                      <textarea
                        rows={2}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        value={formData.customizations.customFields}
                        onChange={(e) => handleInputChange('customizations.customFields', e.target.value)}
                        placeholder="e.g., Registration number, Tax ID, etc."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Preferred Color Palette
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        value={formData.customizations.colorPalette}
                        onChange={(e) => handleInputChange('customizations.colorPalette', e.target.value)}
                        placeholder="e.g., Blue and Green, or provide hex codes"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Additional Modules Needed
                      </label>
                      <div className="space-y-2">
                        {['Feedback Forms', 'Newsletters', 'Project Pages', 'Certificates', 'Analytics Dashboard'].map((module) => (
                          <label key={module} className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formData.customizations.additionalModules.includes(module)}
                              onChange={(e) => {
                                const modules = formData.customizations.additionalModules
                                if (e.target.checked) {
                                  handleInputChange('customizations.additionalModules', [...modules, module])
                                } else {
                                  handleInputChange('customizations.additionalModules', modules.filter(m => m !== module))
                                }
                              }}
                              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                            />
                            <span className="text-gray-700">{module}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Storage Requirements
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        value={formData.customizations.storageRequirements}
                        onChange={(e) => handleInputChange('customizations.storageRequirements', e.target.value)}
                        placeholder="e.g., 20GB for video archives"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        API Integrations Needed
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        value={formData.customizations.apiIntegrations}
                        onChange={(e) => handleInputChange('customizations.apiIntegrations', e.target.value)}
                        placeholder="e.g., Payment gateway, Email service, etc."
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 5: License Selection */}
              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <p className="text-gray-600 mb-6 text-center">
                    Choose the plan that fits your organization's needs. You can upgrade anytime.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {PRICING_TIERS.map((tier) => (
                      <motion.button
                        key={tier.tier}
                        type="button"
                        onClick={() => handleInputChange('licenseTier', tier.tier)}
                        whileHover={{ scale: 1.05, y: -4 }}
                        whileTap={{ scale: 0.95 }}
                        className={`relative p-6 rounded-2xl border-2 text-left transition-all ${
                          formData.licenseTier === tier.tier
                            ? 'border-blue-500 bg-blue-50 shadow-xl'
                            : 'border-gray-200 hover:border-gray-300 bg-white'
                        } ${tier.popular ? 'ring-2 ring-blue-300' : ''}`}
                      >
                        {tier.popular && (
                          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                            POPULAR
                          </div>
                        )}
                        <div className="mb-4">
                          <h3 className="font-bold text-xl text-gray-900 mb-1">{tier.name}</h3>
                          <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-bold text-gray-900">
                              {tier.price === null ? 'Custom' : `${tier.currency}${tier.price.toLocaleString('en-IN')}`}
                            </span>
                            {tier.price !== null && (
                              <span className="text-sm text-gray-600">/{tier.period}</span>
                            )}
                          </div>
                        </div>
                        <div className="space-y-3 mb-4">
                          <div className="flex items-center gap-2 text-sm">
                            <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-gray-700">{tier.storage} storage</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-gray-700">{tier.views} views</span>
                          </div>
                        </div>
                        <ul className="space-y-2">
                          {tier.features.map((feature, idx) => (
                            <li key={idx} className="text-xs text-gray-600 flex items-start gap-2">
                              <span className="text-blue-500 mt-1">•</span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                        {formData.licenseTier === tier.tier && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="mt-4 flex items-center justify-center gap-2 text-blue-600 font-semibold"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Selected
                          </motion.div>
                        )}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 6: Consultation */}
              {step === 6 && (
                <motion.div
                  key="step6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <p className="text-gray-600 mb-6 text-center">
                    Would you like a consultation with our tech team to help you get started?
                  </p>
                  
                  <div className="space-y-4">
                    <motion.button
                      type="button"
                      onClick={() => {
                        handleInputChange('consultationType', 'CALL')
                        handleInputChange('consultationRequested', true)
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full p-6 rounded-xl border-2 text-left transition-all ${
                        formData.consultationType === 'CALL'
                          ? 'border-blue-500 bg-blue-50 shadow-md'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-lg text-gray-900 mb-1">Schedule a Call</h3>
                          <p className="text-sm text-gray-600">Get personalized setup assistance via phone call</p>
                        </div>
                        {formData.consultationType === 'CALL' && (
                          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </motion.button>

                    <motion.button
                      type="button"
                      onClick={() => {
                        handleInputChange('consultationType', 'EMAIL')
                        handleInputChange('consultationRequested', true)
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full p-6 rounded-xl border-2 text-left transition-all ${
                        formData.consultationType === 'EMAIL'
                          ? 'border-blue-500 bg-blue-50 shadow-md'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-lg text-gray-900 mb-1">Email Summary</h3>
                          <p className="text-sm text-gray-600">Receive setup guide and best practices via email</p>
                        </div>
                        {formData.consultationType === 'EMAIL' && (
                          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </motion.button>

                    <motion.button
                      type="button"
                      onClick={() => {
                        handleInputChange('consultationType', 'NONE')
                        handleInputChange('consultationRequested', false)
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full p-6 rounded-xl border-2 text-left transition-all ${
                        formData.consultationType === 'NONE'
                          ? 'border-gray-400 bg-gray-50 shadow-md'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-lg text-gray-900 mb-1">No Thanks</h3>
                          <p className="text-sm text-gray-600">I'll explore on my own</p>
                        </div>
                        {formData.consultationType === 'NONE' && (
                          <div className="w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* Step 7: Admin Account */}
              {step === 7 && (
                <motion.div
                  key="step7"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <p className="text-gray-600 mb-6">
                    Create your administrator account. You'll use this to manage your organization.
                  </p>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Admin Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      value={formData.adminEmail}
                      onChange={(e) => handleInputChange('adminEmail', e.target.value)}
                      placeholder="admin@organization.org"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Admin Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      value={formData.adminName}
                      onChange={(e) => handleInputChange('adminName', e.target.value)}
                      placeholder="Full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Admin Password *
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      value={formData.adminPassword}
                      onChange={(e) => handleInputChange('adminPassword', e.target.value)}
                      placeholder="Minimum 6 characters"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Use at least 6 characters. Choose a strong password to secure your account.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Step 8: Final Settings */}
              {step === 8 && (
                <motion.div
                  key="step8"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <p className="text-gray-600 mb-6">
                    Finalize your organization settings. You can change these anytime after setup.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Primary Brand Color
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
                          value={formData.primaryColor}
                          onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                        />
                        <input
                          type="text"
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                          value={formData.primaryColor}
                          onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                          placeholder="#3B82F6"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Secondary Brand Color
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          className="w-16 h-16 rounded-lg border-2 border-gray-300 cursor-pointer"
                          value={formData.secondaryColor}
                          onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                        />
                        <input
                          type="text"
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                          value={formData.secondaryColor}
                          onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                          placeholder="#10B981"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Maximum Events Per Year
                    </label>
                    <input
                      type="number"
                      min="1"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      value={formData.maxEventsPerYear || ''}
                      onChange={(e) => handleInputChange('maxEventsPerYear', e.target.value ? parseInt(e.target.value) : null)}
                      placeholder="Leave empty for unlimited"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Set a limit on how many events can be created per year. Leave empty for unlimited (requires higher license tier).
                    </p>
                  </div>

                  <div className="space-y-4">
                    <label className="flex items-start p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
                      <input
                        type="checkbox"
                        className="mr-3 mt-1"
                        checked={formData.autoApproveMedia}
                        onChange={(e) => handleInputChange('autoApproveMedia', e.target.checked)}
                      />
                      <div>
                        <span className="font-medium text-gray-900">Auto-approve media uploads</span>
                        <p className="text-sm text-gray-500 mt-1">Media files will be visible immediately without requiring admin approval.</p>
                      </div>
                    </label>

                    <label className="flex items-start p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
                      <input
                        type="checkbox"
                        className="mr-3 mt-1"
                        checked={formData.autoApproveEvents}
                        onChange={(e) => handleInputChange('autoApproveEvents', e.target.checked)}
                      />
                      <div>
                        <span className="font-medium text-gray-900">Auto-approve events</span>
                        <p className="text-sm text-gray-500 mt-1">Events will be published immediately without requiring admin review.</p>
                      </div>
                    </label>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="mt-8 flex justify-between items-center pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={step === 1}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                Previous
              </button>
              
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              >
                {loading
                  ? 'Creating...'
                  : step === totalSteps
                  ? 'Create Organization'
                  : 'Next'}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <Link href="/login" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Already have an account? Sign in
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
