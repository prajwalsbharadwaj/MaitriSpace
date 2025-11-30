import { PrismaClient, UserRole, RegistrationStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding VGVT database...')

  // Create Admin User
  const admin = await prisma.user.upsert({
    where: { email: 'admin@vgvt.org' },
    update: {},
    create: {
      email: 'admin@vgvt.org',
      name: 'Administrator',
      role: UserRole.ADMIN,
    },
  })
  console.log('✅ Created admin user:', admin.email)

  // Create Organizer User
  const organizer = await prisma.user.upsert({
    where: { email: 'organizer@vgvt.org' },
    update: {},
    create: {
      email: 'organizer@vgvt.org',
      name: 'Event Organizer',
      role: UserRole.ORGANIZER,
    },
  })
  console.log('✅ Created organizer user:', organizer.email)

  // Create Contributor User
  const contributor = await prisma.user.upsert({
    where: { email: 'contributor@vgvt.org' },
    update: {},
    create: {
      email: 'contributor@vgvt.org',
      name: 'Contributor',
      role: UserRole.CONTRIBUTOR,
    },
  })
  console.log('✅ Created contributor user:', contributor.email)

  // Create Sample Event
  const event = await prisma.event.create({
    data: {
      title: 'Sciencebition 2024',
      description: 'Annual science exhibition showcasing student projects and innovations.',
      date: new Date('2024-06-15'),
      visible: true,
      createdById: organizer.id,
    },
  })
  console.log('✅ Created sample event:', event.title)

  // Create Sample School
  const school = await prisma.school.create({
    data: {
      name: 'Vivekananda School',
      contactEmail: 'contact@vivekananda.edu',
      approved: true,
      userId: contributor.id,
    },
  })
  console.log('✅ Created sample school:', school.name)

  // Create Sample Registration
  const registration = await prisma.registration.create({
    data: {
      eventId: event.id,
      userId: contributor.id,
      status: RegistrationStatus.CONFIRMED,
    },
  })
  console.log('✅ Created sample registration')

  console.log('\n🎉 Seeding completed!')
  console.log('\n📝 Sample Data:')
  console.log(`- Admin: ${admin.email}`)
  console.log(`- Organizer: ${organizer.email}`)
  console.log(`- Contributor: ${contributor.email}`)
  console.log(`- Event: ${event.title}`)
  console.log(`- School: ${school.name}`)
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
