/**
 * Dummy Data for MaitriSpace Components
 * 
 * NOTE: Use this as inspiration, not strict schema.
 * Adapt based on actual database models and technical constraints.
 */

export const heroData = {
  title: "Transform Your Organization's Impact",
  subtitle: "MaitriSpace empowers NGOs, schools, and community organizations with intelligent tools to manage events, volunteers, fundraising, and media — all in one place.",
  ctaPrimary: "Get Started Free",
  ctaSecondary: "View Our Clients",
  supportingLine: "Trusted by NGOs, schools, and community groups across India.",
  stats: [
    { label: "Active NGOs", value: "500+" },
    { label: "Events Managed", value: "10K+" },
    { label: "Volunteers", value: "50K+" },
    { label: "Satisfaction Rate", value: "99%" },
  ],
}

export const featuresData = [
  {
    icon: "📅",
    title: "Event Management",
    oneLiner: "Plan, publish, and track events with ease.",
    description: "Create, promote, and track events with attendance and media.",
    sampleData: {
      eventsCreated: "4,200+",
      features: ["Registrations", "Attendance tracking", "Event reminders"],
      exampleUseCase: "Blood Donation Drive '25 – 120+ donors registered",
    },
    learnMoreLink: "/features/events",
  },
  {
    icon: "💰",
    title: "Donation Management",
    oneLiner: "Manage contributions and donor relationships effortlessly.",
    description: "Accept online donations and generate automated receipts.",
    sampleData: {
      amountProcessed: "₹15 Cr+",
      features: ["Automated 80G receipts", "Donor management", "Campaign tracking"],
      exampleCampaign: "Warm Winters Fundraiser – ₹1,20,000 raised in 2 weeks",
    },
    learnMoreLink: "/features/donations",
  },
  {
    icon: "👥",
    title: "Volunteer Management",
    oneLiner: "Organize your volunteers like never before.",
    description: "Recruit, manage, and schedule volunteers.",
    sampleData: {
      volunteersOnboarded: "50,000+",
      features: ["Track hours", "Attendance tracking", "Task completion"],
      example: "350 volunteers active across 5 cities",
    },
    learnMoreLink: "/features/volunteers",
  },
  {
    icon: "📊",
    title: "Impact Tracking",
    oneLiner: "Visualize your organization's progress instantly.",
    description: "Track program metrics and generate visual reports.",
    sampleData: {
      weeklyImpact: "400 meals delivered — this week",
      programExample: "Tree Plantation Program: 12,300 saplings planted",
      features: ["PDF reports", "Visual dashboards", "Trend analysis"],
    },
    learnMoreLink: "/features/impact",
  },
  {
    icon: "📸",
    title: "Media Gallery",
    oneLiner: "Organize and share the highlight moments of your initiatives.",
    description: "Upload and organize photos and videos by events.",
    sampleData: {
      imagesUploaded: "14,500+",
      features: ["Tag events", "Tag volunteers", "Location tagging"],
      exampleAlbum: "School Awareness Drive – Photos (28 items)",
    },
    learnMoreLink: "/features/media",
  },
  {
    icon: "📧",
    title: "Communication Tools",
    oneLiner: "Reach your community with effective communication.",
    description: "Send newsletters and announcements easily.",
    sampleData: {
      newslettersSent: "2,000+ monthly",
      exampleDigest: "This Week at Asha Foundation",
      exampleTemplate: "Volunteer Welcome Kit",
    },
    learnMoreLink: "/features/communication",
  },
  {
    icon: "🎯",
    title: "Fundraising Campaigns",
    oneLiner: "Launch campaigns that inspire action.",
    description: "Create and manage fundraising campaigns with goal tracking.",
    sampleData: {
      goalExample: "₹5,00,000",
      progressExample: "72% funded",
      featuredCampaign: "Educate Her Future – Girl Child Education Fund",
    },
    learnMoreLink: "/features/campaigns",
  },
  {
    icon: "📈",
    title: "Analytics & Reports",
    oneLiner: "Insights that help you make better decisions.",
    description: "Get insights into your operations with detailed analytics.",
    sampleData: {
      metrics: ["Event attendance trends", "Donations over time", "Volunteer engagement heatmap"],
      exampleData: "User growth +34% last quarter",
    },
    learnMoreLink: "/features/analytics",
  },
  {
    icon: "🏫",
    title: "School Partnerships",
    oneLiner: "Manage your collaborations with schools and institutions.",
    description: "Connect and collaborate with educational institutions.",
    sampleData: {
      partneredSchools: "65",
      programExample: "Clean Campus Initiative",
      attendanceSnapshot: "325 students participated this month",
    },
    learnMoreLink: "/features/schools",
  },
]

export const onboardingStepsData = [
  {
    step: 1,
    title: "Sign Up",
    details: [
      "No credit card required",
      "Instant account creation",
      "12 organizations signed up this week",
      "Avg setup time: 4 minutes",
    ],
  },
  {
    step: 2,
    title: "Customize",
    details: [
      "Upload logo",
      "Select brand colors",
      "Configure preferences",
      "Events Module: ON",
      "Donations Module: OFF",
    ],
    brandingExample: {
      logo: "Lorem Foundation Logo",
      colors: ["#0f8b8d", "#ecf4f3"],
    },
  },
  {
    step: 3,
    title: "Launch",
    details: [
      "Create first event",
      "Invite team members",
      "Your first event has 24 views already!",
      "Invite your team: Add up to 10 members initially",
    ],
  },
]

export const clientsData = [
  {
    name: "Asha Jyoti Foundation",
    type: "NGO",
    description: "Works with underserved communities to provide education and healthcare services.",
    impactStats: {
      events: 120,
      volunteers: 950,
      fundsRaised: "₹42,00,000",
    },
  },
  {
    name: "SmileTree Trust",
    type: "Environmental NGO",
    description: "Conducts environmental awareness and plantation drives across rural areas.",
    impactStats: {
      events: 80,
      volunteers: 400,
      fundsRaised: "₹28,50,000",
    },
  },
  {
    name: "Little Steps Education Society",
    type: "Educational NGO",
    description: "Provides quality education to underprivileged children in urban slums.",
    impactStats: {
      events: 95,
      volunteers: 650,
      fundsRaised: "₹35,00,000",
    },
  },
  {
    name: "GreenEarth Community",
    type: "Community Group",
    description: "Local community group focused on sustainable living and waste management.",
    impactStats: {
      events: 60,
      volunteers: 280,
      fundsRaised: "₹15,00,000",
    },
  },
  {
    name: "Hope & Hunger Relief Group",
    type: "NGO",
    description: "Distributes food and essential supplies to families in need.",
    impactStats: {
      events: 150,
      volunteers: 1200,
      fundsRaised: "₹55,00,000",
    },
  },
  {
    name: "Vimal Seva Sangh",
    type: "Trust",
    description: "Social welfare organization providing healthcare and education support.",
    impactStats: {
      events: 110,
      volunteers: 750,
      fundsRaised: "₹38,00,000",
    },
  },
  {
    name: "Sunrise Social Welfare Society",
    type: "NGO",
    description: "Empowers women and children through skill development programs.",
    impactStats: {
      events: 85,
      volunteers: 520,
      fundsRaised: "₹32,00,000",
    },
  },
  {
    name: "Vidya Upliftment Mission",
    type: "Educational NGO",
    description: "Bridges the education gap in rural communities through digital learning.",
    impactStats: {
      events: 70,
      volunteers: 380,
      fundsRaised: "₹22,00,000",
    },
  },
]

export const pricingTiersData = [
  {
    tier: "FREE",
    name: "Free",
    price: 0,
    currency: "₹",
    period: "year",
    storage: "2GB",
    views: "5,000 monthly",
    features: [
      "Basic modules",
      "Community support",
      "Standard templates",
      "Up to 3 events per year",
      "Basic media storage",
    ],
    popular: false,
  },
  {
    tier: "BASIC",
    name: "Starter",
    price: 2999,
    currency: "₹",
    period: "year",
    storage: "10GB",
    views: "50,000 monthly",
    features: [
      "All standard modules",
      "Email support",
      "Custom branding",
      "Analytics",
      "Unlimited events",
      "Up to 100 volunteers",
    ],
    popular: true,
  },
  {
    tier: "PROFESSIONAL",
    name: "Growth",
    price: 11999,
    currency: "₹",
    period: "year",
    storage: "50GB",
    views: "500,000 monthly",
    features: [
      "Advanced modules",
      "Priority support",
      "Volunteer analytics",
      "PDF reports",
      "API access",
      "Unlimited volunteers",
    ],
    popular: false,
  },
  {
    tier: "ENTERPRISE",
    name: "Enterprise",
    price: null,
    currency: "₹",
    period: "year",
    storage: "Unlimited",
    views: "Unlimited",
    features: [
      "Custom modules",
      "White-label",
      "Dedicated consultant",
      "Custom integrations",
      "SLA guarantee",
      "On-premise option",
    ],
    popular: false,
  },
]

export const footerData = {
  support: {
    title: "Support",
    links: [
      { label: "FAQs", href: "/faqs" },
      { label: "Getting Started", href: "/getting-started" },
      { label: "Troubleshooting Guide", href: "/troubleshooting" },
      { label: "Contact Support", href: "/contact" },
    ],
  },
  contact: {
    email: "support@maitrispace.in",
    phone: "+91 98765 43210",
  },
}

export const expandedFeatureData = {
  eventManagement: {
    upcomingEvents: [
      { title: "Community Health Camp", date: "Feb 16, 2025" },
      { title: "Tree Plantation Drive", date: "March 4, 2025" },
    ],
    lastEventStats: {
      attendees: 134,
      registrations: 68,
      photos: 42,
    },
  },
  volunteerManagement: {
    activeVolunteers: 412,
    pendingTasks: 38,
    topVolunteers: [
      { name: "Rhea M", hours: 28 },
      { name: "Arjun P", hours: 17 },
    ],
  },
  mediaGallery: {
    albums: [
      { title: "Annual Day 2025", images: 38 },
      { title: "Slum Teaching Program", images: 22 },
    ],
  },
  analytics: {
    donationsThisMonth: "₹58,200",
    newVolunteers: 76,
    eventReach: "+112%",
  },
}

