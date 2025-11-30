import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'

/**
 * Legacy dashboard page - redirects to tenant dashboard
 * This page is kept for backward compatibility
 */
export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/login')
  }

  // Get organization slug from session
  const organizationId = session.user.organizationId as string | undefined

  if (!organizationId) {
    // No organization context - redirect to login
    redirect('/login')
  }

  // Fetch organization to get slug
  const organization = await prisma.organization.findUnique({
    where: { id: organizationId },
    select: { slug: true },
  })

  if (!organization) {
    redirect('/login')
  }

  // Redirect to tenant dashboard
  redirect(`/${organization.slug}/dashboard`)
}

