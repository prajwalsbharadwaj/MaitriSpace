/**
 * Seed script for Multi-Tenant NGO SaaS Platform
 * Creates 10 dummy tenants including VGVT
 */

import { PrismaClient, LicenseTier, UserRole } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

// Helper function to generate realistic sample data for each NGO
function getSampleDataForNGO(slug: string, currentYear: number) {
  const data: any = {
    events: [],
    media: [],
    contributions: [],
  }

  switch (slug) {
    case 'vgvt':
      data.events = [
        {
          title: 'Science Exhibition 2024',
          description: 'Annual science exhibition showcasing innovative projects from students across the region. Features interactive demonstrations, student presentations, and awards ceremony.',
          date: new Date(`${currentYear}-06-15`),
          year: currentYear,
          location: 'Bangalore Convention Center',
          status: 'PUBLISHED',
          visible: true,
        },
        {
          title: 'Yoga & Wellness Camp 2024',
          description: 'Community yoga camp focusing on health, wellness, and traditional practices. Open to all ages with sessions on meditation, asanas, and holistic health.',
          date: new Date(`${currentYear}-08-20`),
          year: currentYear,
          location: 'Nandi Hills Retreat Center',
          status: 'PUBLISHED',
          visible: true,
        },
      ]
      data.media = [
        { url: 'https://via.placeholder.com/800x600/3B82F6/FFFFFF?text=Science+Exhibition+2024', caption: 'Students presenting their innovative science projects', type: 'IMAGE', visible: true },
        { url: 'https://via.placeholder.com/800x600/10B981/FFFFFF?text=Yoga+Camp+2024', caption: 'Community members participating in morning yoga session', type: 'IMAGE', visible: true },
      ]
      data.contributions = [
        {
          title: 'Our Mission: Scientific Temper and Yogic Living',
          content: `VIGNANA GNANA VIKASA TRUST® is a charitable organization (listed under provisions 80G and 12A of Income tax Act 1961) founded in 2010. Our vision is to enable children for sustainable development of Scientific temper and Yogic approach to lead healthy and balanced life. We organize regular workshops, exhibitions, and camps to promote awareness in Science, Yoga, and traditional knowledge systems.`,
          visible: true,
        },
      ]
      break

    case 'greenearth':
      data.events = [
        {
          title: 'Tree Plantation Drive 2024',
          description: 'Community tree plantation initiative across Mumbai. Join us in planting 1000 saplings and learn about environmental conservation.',
          date: new Date(`${currentYear}-07-10`),
          year: currentYear,
          location: 'Mumbai Green Belt',
          status: 'PUBLISHED',
          visible: true,
        },
        {
          title: 'Eco-Workshop: Sustainable Living',
          description: 'Learn practical tips for reducing your carbon footprint. Topics include waste management, energy conservation, and sustainable practices.',
          date: new Date(`${currentYear}-09-05`),
          year: currentYear,
          location: 'Community Center, Mumbai',
          status: 'PUBLISHED',
          visible: true,
        },
      ]
      data.media = [
        { url: 'https://via.placeholder.com/800x600/10B981/FFFFFF?text=Tree+Plantation', caption: 'Volunteers planting saplings during the drive', type: 'IMAGE', visible: true },
        { url: 'https://via.placeholder.com/800x600/059669/FFFFFF?text=Eco+Workshop', caption: 'Participants learning about sustainable practices', type: 'IMAGE', visible: true },
      ]
      data.contributions = [
        {
          title: 'Why Environmental Conservation Matters',
          content: `Green Earth Foundation is committed to creating a sustainable future through community engagement and environmental education. Our programs focus on practical conservation methods that individuals and communities can adopt to make a real difference.`,
          visible: true,
        },
      ]
      break

    case 'edufirst':
      data.events = [
        {
          title: 'Summer Learning Camp 2024',
          description: 'Free educational camp for underprivileged children. Includes math, science, English, and computer skills training.',
          date: new Date(`${currentYear}-06-01`),
          year: currentYear,
          location: 'Delhi Public School',
          status: 'PUBLISHED',
          visible: true,
        },
        {
          title: 'Career Guidance Workshop',
          description: 'Helping students explore career options and develop necessary skills for their future.',
          date: new Date(`${currentYear}-10-15`),
          year: currentYear,
          location: 'Community Hall, Delhi',
          status: 'PUBLISHED',
          visible: true,
        },
      ]
      data.media = [
        { url: 'https://via.placeholder.com/800x600/F59E0B/FFFFFF?text=Learning+Camp', caption: 'Students engaged in interactive learning activities', type: 'IMAGE', visible: true },
        { url: 'https://via.placeholder.com/800x600/D97706/FFFFFF?text=Career+Workshop', caption: 'Career guidance session in progress', type: 'IMAGE', visible: true },
      ]
      data.contributions = [
        {
          title: 'Empowering Through Education',
          content: `Education First Initiative believes that quality education is the foundation for breaking the cycle of poverty. We work with schools, communities, and families to ensure every child has access to learning opportunities that will shape their future.`,
          visible: true,
        },
      ]
      break

    case 'healthcare':
      data.events = [
        {
          title: 'Rural Health Camp',
          description: 'Free health checkup camp providing medical consultations, basic tests, and health awareness sessions for rural communities.',
          date: new Date(`${currentYear}-07-20`),
          year: currentYear,
          location: 'Village Community Center, Chennai',
          status: 'PUBLISHED',
          visible: true,
        },
        {
          title: 'Health Awareness Drive',
          description: 'Spreading awareness about preventive healthcare, nutrition, and hygiene practices in remote areas.',
          date: new Date(`${currentYear}-11-10`),
          year: currentYear,
          location: 'Multiple Villages, Tamil Nadu',
          status: 'PUBLISHED',
          visible: true,
        },
      ]
      data.media = [
        { url: 'https://via.placeholder.com/800x600/EF4444/FFFFFF?text=Health+Camp', caption: 'Doctors conducting health checkups', type: 'IMAGE', visible: true },
        { url: 'https://via.placeholder.com/800x600/DC2626/FFFFFF?text=Health+Awareness', caption: 'Health awareness session with community members', type: 'IMAGE', visible: true },
      ]
      data.contributions = [
        {
          title: 'Bridging the Healthcare Gap',
          content: `Rural Healthcare Trust is dedicated to making quality healthcare accessible to remote and underserved communities. Through mobile clinics, health camps, and awareness programs, we bring essential medical services to those who need it most.`,
          visible: true,
        },
      ]
      break

    case 'womenempower':
      data.events = [
        {
          title: 'Women Entrepreneurship Summit',
          description: 'Inspiring women entrepreneurs share their journeys. Includes workshops on business planning, marketing, and financial management.',
          date: new Date(`${currentYear}-08-15`),
          year: currentYear,
          location: 'Kolkata Business Center',
          status: 'PUBLISHED',
          visible: true,
        },
        {
          title: 'Skill Development Workshop',
          description: 'Free skill training in tailoring, digital literacy, and handicrafts to help women start their own businesses.',
          date: new Date(`${currentYear}-09-25`),
          year: currentYear,
          location: 'Community Training Center',
          status: 'PUBLISHED',
          visible: true,
        },
      ]
      data.media = [
        { url: 'https://via.placeholder.com/800x600/EC4899/FFFFFF?text=Entrepreneurship+Summit', caption: 'Women entrepreneurs sharing their success stories', type: 'IMAGE', visible: true },
        { url: 'https://via.placeholder.com/800x600/DB2777/FFFFFF?text=Skill+Workshop', caption: 'Participants learning new skills', type: 'IMAGE', visible: true },
      ]
      data.contributions = [
        {
          title: 'Empowering Women, Transforming Communities',
          content: `Women Empowerment Network provides training, mentorship, and resources to help women achieve economic independence. We believe that when women thrive, entire communities benefit.`,
          visible: true,
        },
      ]
      break

    case 'animalcare':
      data.events = [
        {
          title: 'Pet Adoption Drive',
          description: 'Find your perfect companion! Meet rescued dogs and cats looking for loving homes. All animals are vaccinated and neutered.',
          date: new Date(`${currentYear}-07-05`),
          year: currentYear,
          location: 'Pune Animal Shelter',
          status: 'PUBLISHED',
          visible: true,
        },
        {
          title: 'Animal Welfare Awareness Program',
          description: 'Learn about responsible pet ownership, animal rights, and how to help stray animals in your community.',
          date: new Date(`${currentYear}-10-20`),
          year: currentYear,
          location: 'Community Park, Pune',
          status: 'PUBLISHED',
          visible: true,
        },
      ]
      data.media = [
        { url: 'https://via.placeholder.com/800x600/8B5CF6/FFFFFF?text=Pet+Adoption', caption: 'Adoptable pets at our shelter', type: 'IMAGE', visible: true },
        { url: 'https://via.placeholder.com/800x600/7C3AED/FFFFFF?text=Animal+Welfare', caption: 'Community members learning about animal care', type: 'IMAGE', visible: true },
      ]
      data.contributions = [
        {
          title: 'Our Commitment to Animal Welfare',
          content: `Animal Care Society rescues, rehabilitates, and rehomes abandoned and injured animals. We also work to raise awareness about animal rights and promote responsible pet ownership in our community.`,
          visible: true,
        },
      ]
      break

    case 'youthsports':
      data.events = [
        {
          title: 'Youth Sports Tournament 2024',
          description: 'Annual multi-sport tournament for youth from disadvantaged backgrounds. Includes football, cricket, and athletics competitions.',
          date: new Date(`${currentYear}-08-10`),
          year: currentYear,
          location: 'Hyderabad Sports Complex',
          status: 'PUBLISHED',
          visible: true,
        },
        {
          title: 'Sports Coaching Camp',
          description: 'Free coaching sessions in various sports. Professional trainers help young athletes develop their skills and passion for sports.',
          date: new Date(`${currentYear}-09-15`),
          year: currentYear,
          location: 'Local Sports Ground',
          status: 'PUBLISHED',
          visible: true,
        },
      ]
      data.media = [
        { url: 'https://via.placeholder.com/800x600/06B6D4/FFFFFF?text=Sports+Tournament', caption: 'Young athletes competing in the tournament', type: 'IMAGE', visible: true },
        { url: 'https://via.placeholder.com/800x600/0891B2/FFFFFF?text=Coaching+Camp', caption: 'Coaching session in progress', type: 'IMAGE', visible: true },
      ]
      data.contributions = [
        {
          title: 'Sports: Building Character and Community',
          content: `Youth Sports Foundation believes that sports teach valuable life skills like teamwork, discipline, and perseverance. We provide opportunities for young people from all backgrounds to participate in sports and physical activities.`,
          visible: true,
        },
      ]
      break

    case 'eldercare':
      data.events = [
        {
          title: 'Senior Citizens Day Celebration',
          description: 'A day of activities, entertainment, and social interaction for elderly community members. Includes health checkups and cultural programs.',
          date: new Date(`${currentYear}-10-01`),
          year: currentYear,
          location: 'Community Center, Bangalore',
          status: 'PUBLISHED',
          visible: true,
        },
        {
          title: 'Health & Wellness Program for Seniors',
          description: 'Regular health monitoring, exercise sessions, and social activities designed specifically for senior citizens.',
          date: new Date(`${currentYear}-11-05`),
          year: currentYear,
          location: 'Senior Care Center',
          status: 'PUBLISHED',
          visible: true,
        },
      ]
      data.media = [
        { url: 'https://via.placeholder.com/800x600/F97316/FFFFFF?text=Senior+Citizens+Day', caption: 'Elderly members enjoying the celebration', type: 'IMAGE', visible: true },
        { url: 'https://via.placeholder.com/800x600/EA580C/FFFFFF?text=Wellness+Program', caption: 'Seniors participating in wellness activities', type: 'IMAGE', visible: true },
      ]
      data.contributions = [
        {
          title: 'Honoring Our Elders',
          content: `Elder Care Foundation provides support, companionship, and care services to senior citizens. We believe that our elders deserve dignity, respect, and quality of life in their golden years.`,
          visible: true,
        },
      ]
      break

    case 'tech4good':
      data.events = [
        {
          title: 'Digital Literacy Workshop',
          description: 'Free computer and internet training for underserved communities. Learn basic computer skills, internet usage, and digital safety.',
          date: new Date(`${currentYear}-07-25`),
          year: currentYear,
          location: 'Tech Training Center, Bangalore',
          status: 'PUBLISHED',
          visible: true,
        },
        {
          title: 'Coding Bootcamp for Youth',
          description: 'Intensive coding program teaching programming fundamentals to young people from disadvantaged backgrounds.',
          date: new Date(`${currentYear}-09-10`),
          year: currentYear,
          location: 'Computer Lab, Bangalore',
          status: 'PUBLISHED',
          visible: true,
        },
      ]
      data.media = [
        { url: 'https://via.placeholder.com/800x600/6366F1/FFFFFF?text=Digital+Literacy', caption: 'Participants learning computer skills', type: 'IMAGE', visible: true },
        { url: 'https://via.placeholder.com/800x600/4F46E5/FFFFFF?text=Coding+Bootcamp', caption: 'Students working on coding projects', type: 'IMAGE', visible: true },
      ]
      data.contributions = [
        {
          title: 'Bridging the Digital Divide',
          content: `Tech for Good Initiative works to ensure that everyone has access to technology education and resources. In today's digital world, these skills are essential for economic opportunity and social participation.`,
          visible: true,
        },
      ]
      break

    case 'artsculture':
      data.events = [
        {
          title: 'Traditional Arts Festival',
          description: 'Celebration of traditional Indian arts and crafts. Features live demonstrations, workshops, and exhibitions by master artisans.',
          date: new Date(`${currentYear}-08-30`),
          year: currentYear,
          location: 'Cultural Center, Jaipur',
          status: 'PUBLISHED',
          visible: true,
        },
        {
          title: 'Heritage Preservation Workshop',
          description: 'Learn about traditional crafts and help preserve cultural heritage. Hands-on sessions in pottery, weaving, and folk art.',
          date: new Date(`${currentYear}-10-25`),
          year: currentYear,
          location: 'Artisan Village, Jaipur',
          status: 'PUBLISHED',
          visible: true,
        },
      ]
      data.media = [
        { url: 'https://via.placeholder.com/800x600/DC2626/FFFFFF?text=Arts+Festival', caption: 'Traditional artisans showcasing their work', type: 'IMAGE', visible: true },
        { url: 'https://via.placeholder.com/800x600/B91C1C/FFFFFF?text=Heritage+Workshop', caption: 'Participants learning traditional crafts', type: 'IMAGE', visible: true },
      ]
      data.contributions = [
        {
          title: 'Preserving Our Cultural Heritage',
          content: `Arts & Culture Preservation Society works to keep traditional arts and crafts alive. We support artisans, organize cultural events, and educate communities about the importance of preserving our rich cultural heritage.`,
          visible: true,
        },
      ]
      break
  }

  return data
}

// Dummy NGOs data
const dummyNGOs = [
  {
    slug: 'vgvt',
    name: 'VIGNANA GNANA VIKASA TRUST®',
    legalName: 'Vignana Gnana Vikasa Trust',
    email: 'bharadwajsprajwal19@gmail.com',
    password: 'vgvt123',
    description: 'Non profit oriented Group of dedicated professionals committed to serve the cause of creating awareness in Science, Yoga and other useful knowledge streams based on Indian ancient wealth of knowledge resources',
    address: 'Gavipuram Extension, Hanumanthnagar, Bangalore, India 560019',
    phone: '+91 9141229802',
    website: 'https://vgvt.wordpress.com',
    licenseTier: LicenseTier.FREE,
    primaryColor: '#3B82F6',
    secondaryColor: '#10B981',
  },
  {
    slug: 'greenearth',
    name: 'Green Earth Foundation',
    legalName: 'Green Earth Foundation',
    email: 'admin@greenearth.org',
    password: 'green123',
    description: 'Dedicated to environmental conservation and sustainable development practices across communities.',
    address: '123 Eco Street, Mumbai, India',
    phone: '+91 9876543210',
    website: 'https://greenearth.org',
    licenseTier: LicenseTier.BASIC,
    primaryColor: '#10B981',
    secondaryColor: '#059669',
  },
  {
    slug: 'edufirst',
    name: 'Education First Initiative',
    legalName: 'Education First Initiative',
    email: 'contact@edufirst.org',
    password: 'edu123',
    description: 'Empowering underprivileged children through quality education and skill development programs.',
    address: '456 Learning Lane, Delhi, India',
    phone: '+91 9876543211',
    website: 'https://edufirst.org',
    licenseTier: LicenseTier.BASIC,
    primaryColor: '#F59E0B',
    secondaryColor: '#D97706',
  },
  {
    slug: 'healthcare',
    name: 'Rural Healthcare Trust',
    legalName: 'Rural Healthcare Trust',
    email: 'info@ruralhealth.org',
    password: 'health123',
    description: 'Providing accessible healthcare services to rural and remote communities.',
    address: '789 Health Avenue, Chennai, India',
    phone: '+91 9876543212',
    website: 'https://ruralhealth.org',
    licenseTier: LicenseTier.PROFESSIONAL,
    primaryColor: '#EF4444',
    secondaryColor: '#DC2626',
  },
  {
    slug: 'womenempower',
    name: 'Women Empowerment Network',
    legalName: 'Women Empowerment Network',
    email: 'hello@womenempower.org',
    password: 'women123',
    description: 'Supporting women through skill training, entrepreneurship, and leadership development.',
    address: '321 Empowerment Road, Kolkata, India',
    phone: '+91 9876543213',
    website: 'https://womenempower.org',
    licenseTier: LicenseTier.BASIC,
    primaryColor: '#EC4899',
    secondaryColor: '#DB2777',
  },
  {
    slug: 'animalcare',
    name: 'Animal Care Society',
    legalName: 'Animal Care Society',
    email: 'care@animalcare.org',
    password: 'animal123',
    description: 'Rescuing, rehabilitating, and finding homes for abandoned and injured animals.',
    address: '654 Pet Street, Pune, India',
    phone: '+91 9876543214',
    website: 'https://animalcare.org',
    licenseTier: LicenseTier.FREE,
    primaryColor: '#8B5CF6',
    secondaryColor: '#7C3AED',
  },
  {
    slug: 'youthsports',
    name: 'Youth Sports Foundation',
    legalName: 'Youth Sports Foundation',
    email: 'sports@youthsports.org',
    password: 'sports123',
    description: 'Promoting sports and physical fitness among youth from disadvantaged backgrounds.',
    address: '987 Sports Complex, Hyderabad, India',
    phone: '+91 9876543215',
    website: 'https://youthsports.org',
    licenseTier: LicenseTier.BASIC,
    primaryColor: '#06B6D4',
    secondaryColor: '#0891B2',
  },
  {
    slug: 'eldercare',
    name: 'Elder Care Foundation',
    legalName: 'Elder Care Foundation',
    email: 'care@eldercare.org',
    password: 'elder123',
    description: 'Providing care, support, and companionship to elderly citizens in need.',
    address: '147 Care Home, Bangalore, India',
    phone: '+91 9876543216',
    website: 'https://eldercare.org',
    licenseTier: LicenseTier.FREE,
    primaryColor: '#F97316',
    secondaryColor: '#EA580C',
  },
  {
    slug: 'tech4good',
    name: 'Tech for Good Initiative',
    legalName: 'Tech for Good Initiative',
    email: 'tech@tech4good.org',
    password: 'tech123',
    description: 'Bridging the digital divide by providing technology education and resources to underserved communities.',
    address: '258 Tech Park, Bangalore, India',
    phone: '+91 9876543217',
    website: 'https://tech4good.org',
    licenseTier: LicenseTier.PROFESSIONAL,
    primaryColor: '#6366F1',
    secondaryColor: '#4F46E5',
  },
  {
    slug: 'artsculture',
    name: 'Arts & Culture Preservation Society',
    legalName: 'Arts & Culture Preservation Society',
    email: 'arts@artsculture.org',
    password: 'arts123',
    description: 'Preserving and promoting traditional arts, crafts, and cultural heritage.',
    address: '369 Culture Street, Jaipur, India',
    phone: '+91 9876543218',
    website: 'https://artsculture.org',
    licenseTier: LicenseTier.BASIC,
    primaryColor: '#DC2626',
    secondaryColor: '#B91C1C',
  },
]

async function main() {
  console.log('🌱 Starting seed...')

  // ============================================
  // 1. Create License Tiers
  // ============================================
  console.log('Creating license tiers...')

  await prisma.licenseTierConfig.upsert({
    where: { tier: LicenseTier.FREE },
    update: {},
    create: {
      tier: LicenseTier.FREE,
      name: 'Free',
      maxStorageGB: 2.0,
      maxVisitors: 5000,
      maxEventsPerYear: 3,
      maxUsers: 5,
      priceYearly: 0,
      features: {
        customDomain: false,
        analytics: false,
        prioritySupport: false,
      },
    },
  })

  await prisma.licenseTierConfig.upsert({
    where: { tier: LicenseTier.BASIC },
    update: {},
    create: {
      tier: LicenseTier.BASIC,
      name: 'Starter',
      maxStorageGB: 10.0,
      maxVisitors: 50000,
      maxEventsPerYear: 12,
      maxUsers: 20,
      priceYearly: 2999,
      features: {
        customDomain: false,
        analytics: true,
        prioritySupport: false,
      },
    },
  })

  await prisma.licenseTierConfig.upsert({
    where: { tier: LicenseTier.PROFESSIONAL },
    update: {},
    create: {
      tier: LicenseTier.PROFESSIONAL,
      name: 'Growth',
      maxStorageGB: 50.0,
      maxVisitors: 500000,
      maxEventsPerYear: null,
      maxUsers: null,
      priceYearly: 11999,
      features: {
        customDomain: true,
        analytics: true,
        prioritySupport: true,
        volunteerAnalytics: true,
        pdfReports: true,
        apiAccess: true,
      },
    },
  })

  await prisma.licenseTierConfig.upsert({
    where: { tier: LicenseTier.ENTERPRISE },
    update: {},
    create: {
      tier: LicenseTier.ENTERPRISE,
      name: 'Enterprise',
      maxStorageGB: 999999, // effectively unlimited
      maxVisitors: null,
      maxEventsPerYear: null,
      maxUsers: null,
      priceYearly: null, // custom pricing
      features: {
        customDomain: true,
        analytics: true,
        prioritySupport: true,
        whiteLabel: true,
        customIntegrations: true,
        dedicatedSupport: true,
        slaGuarantee: true,
      },
    },
  })

  console.log('✅ License tiers created')

  // ============================================
  // 2. Create Organizations and Users
  // ============================================
  console.log('Creating organizations and users...')

  const currentYear = new Date().getFullYear()

  for (const ngo of dummyNGOs) {
    console.log(`Creating ${ngo.name}...`)

    // Create organization
    const org = await prisma.organization.upsert({
      where: { slug: ngo.slug },
      update: {},
      create: {
        slug: ngo.slug,
        name: ngo.name,
        legalName: ngo.legalName,
        email: ngo.email,
        description: ngo.description,
        address: ngo.address,
        phone: ngo.phone,
        website: ngo.website,
        licenseTier: ngo.licenseTier,
        isActive: true,
      },
    })

    // Create tenant config
    await prisma.tenantConfig.upsert({
      where: { organizationId: org.id },
      update: {},
      create: {
        organizationId: org.id,
        primaryColor: ngo.primaryColor,
        secondaryColor: ngo.secondaryColor,
        maxEventsPerYear: ngo.licenseTier === LicenseTier.FREE ? 3 : null,
        maxSessionsPerEvent: 10,
        maxMediaPerEvent: 50,
        autoApproveMedia: false,
        autoApproveEvents: false,
        enableRegistrations: true,
        enableVolunteers: true,
        enableSchools: true,
        enableAnalytics: true,
      },
    })

    // Create admin user
    const passwordHash = await bcrypt.hash(ngo.password, 10)
    const admin = await prisma.user.upsert({
      where: {
        organizationId_email: {
          organizationId: org.id,
          email: ngo.email,
        },
      },
      update: {},
      create: {
        email: ngo.email,
        name: `${ngo.name} Administrator`,
        passwordHash,
        organizationId: org.id,
        role: UserRole.OWNER,
        isActive: true,
        emailVerified: true,
      },
    })

    // Create realistic sample data for each organization
    const sampleData = getSampleDataForNGO(ngo.slug, currentYear)
    
    if (sampleData.events.length > 0) {
      const createdEvents = await prisma.event.createMany({
        data: sampleData.events.map((event: any) => ({
          ...event,
          organizationId: org.id,
          createdById: admin.id,
        })),
      })

      const events = await prisma.event.findMany({
        where: { organizationId: org.id },
      })

      // Create sample media
      if (sampleData.media.length > 0 && events.length > 0) {
        await prisma.media.createMany({
          data: sampleData.media.map((media: any, idx: number) => ({
            ...media,
            organizationId: org.id,
            eventId: events[idx % events.length]?.id,
            uploadedById: admin.id,
          })),
        })
      }

      // Create sample contributions
      if (sampleData.contributions.length > 0) {
        await prisma.contribution.createMany({
          data: sampleData.contributions.map((contrib: any) => ({
            ...contrib,
            organizationId: org.id,
            createdById: admin.id,
          })),
        })
      }
    }

    console.log(`✅ ${ngo.name} created`)
  }

  // ============================================
  // Summary
  // ============================================
  console.log('\n✨ Seed completed successfully!')
  console.log(`\n📋 Created ${dummyNGOs.length} organizations:`)
  dummyNGOs.forEach((ngo) => {
    console.log(`   - ${ngo.name} (${ngo.slug})`)
    console.log(`     Email: ${ngo.email} | Password: ${ngo.password}`)
    console.log(`     Dashboard: /${ngo.slug}/dashboard`)
    console.log(`     Public: /${ngo.slug}/public`)
  })
  console.log('\n🌐 Portfolio: /portfolio')
  console.log('🏠 Landing: /')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
