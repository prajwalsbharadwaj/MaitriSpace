import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'

/**
 * Legacy create event page - redirects to tenant dashboard
 */
export default async function CreateEventPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/login')
  }

  const organizationId = session.user.organizationId as string | undefined

  if (!organizationId) {
    redirect('/login')
  }

  const organization = await prisma.organization.findUnique({
    where: { id: organizationId },
    select: { slug: true },
  })

  if (!organization) {
    redirect('/login')
  }

  redirect(`/${organization.slug}/dashboard`)
}
