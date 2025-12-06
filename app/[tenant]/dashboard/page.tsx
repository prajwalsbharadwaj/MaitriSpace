import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import Link from 'next/link'
import { withDatabaseErrorHandling } from '@/lib/db-error-handler'

interface PageProps {
  params: {
    tenant: string
  }
}

export default async function TenantDashboardPage({ params }: PageProps) {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect(`/${params.tenant}/login`)
  }

  // Verify user belongs to this tenant with error handling
  const organization = await withDatabaseErrorHandling(
    () => prisma.organization.findUnique({
      where: { slug: params.tenant },
      include: {
        config: true,
        _count: {
          select: {
            users: true,
            events: true,
            media: true,
            contributions: true,
          },
        },
      },
    })
  )

  if (!organization || organization.id !== session.user.organizationId) {
    redirect('/login')
  }

  const user = await withDatabaseErrorHandling(
    () => prisma.user.findUnique({
      where: { id: session.user.id },
    })
  )

  if (!user) {
    redirect('/login')
  }

  // Get recent events with error handling
  const recentEvents = await withDatabaseErrorHandling(
    () => prisma.event.findMany({
      where: { organizationId: organization.id },
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: {
        _count: {
          select: {
            registrations: true,
            media: true,
          },
        },
      },
    }),
    []
  ) || []

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              Welcome back, {user.name.split(' ')[0]}!
            </h1>
            <p className="text-gray-600 text-lg">
              {organization.name} Dashboard
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold mr-2">
                {user.role}
              </span>
              <span className="inline-block px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-semibold">
                {organization.licenseTier} Plan
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-md border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-blue-700 mb-1">Team Members</h3>
              <p className="text-3xl font-bold text-blue-900">{organization._count.users}</p>
            </div>
            <div className="text-3xl">👥</div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl shadow-md border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-green-700 mb-1">Events</h3>
              <p className="text-3xl font-bold text-green-900">{organization._count.events}</p>
            </div>
            <div className="text-3xl">📅</div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl shadow-md border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-purple-700 mb-1">Media Files</h3>
              <p className="text-3xl font-bold text-purple-900">{organization._count.media}</p>
            </div>
            <div className="text-3xl">📸</div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl shadow-md border border-orange-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-orange-700 mb-1">Contributions</h3>
              <p className="text-3xl font-bold text-orange-900">
                {organization._count.contributions}
              </p>
            </div>
            <div className="text-3xl">✍️</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(user.role === 'ADMIN' ||
            user.role === 'ORGANIZER' ||
            user.role === 'OWNER') && (
            <>
              <Link
                href={`/${params.tenant}/dashboard/events/create`}
                className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-6 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <div className="text-3xl mb-3">📅</div>
                <h3 className="font-bold text-lg mb-2">Create Event</h3>
                <p className="text-sm opacity-90 leading-relaxed">
                  Organize and promote your next event. Manage registrations and share updates with your community.
                </p>
              </Link>
              <Link
                href={`/${params.tenant}/dashboard/media/upload`}
                className="bg-gradient-to-br from-green-600 to-green-700 text-white p-6 rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <div className="text-3xl mb-3">📸</div>
                <h3 className="font-bold text-lg mb-2">Upload Media</h3>
                <p className="text-sm opacity-90 leading-relaxed">
                  Share photos and videos from your events. Build a beautiful gallery to showcase your organization&apos;s impact.
                </p>
              </Link>
            </>
          )}
          {(user.role === 'ADMIN' || user.role === 'OWNER') && (
            <Link
              href={`/${params.tenant}/dashboard/settings`}
              className="bg-gradient-to-br from-purple-600 to-purple-700 text-white p-6 rounded-xl hover:from-purple-700 hover:to-purple-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="text-3xl mb-3">⚙️</div>
              <h3 className="font-bold text-lg mb-2">Settings</h3>
              <p className="text-sm opacity-90 leading-relaxed">
                Customize your organization&apos;s branding, configure limits, and manage feature preferences.
              </p>
            </Link>
          )}
        </div>
      </div>

      {/* Recent Events */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Recent Events</h2>
        {recentEvents.length === 0 ? (
          <div className="bg-gray-50 rounded-xl p-12 text-center border-2 border-dashed border-gray-300">
            <div className="text-5xl mb-4">📅</div>
            <p className="text-gray-700 text-lg font-semibold mb-2">No events created yet</p>
            <p className="text-gray-500 mb-6">Get started by creating your first event to engage with your community.</p>
            {(user.role === 'ADMIN' || user.role === 'ORGANIZER' || user.role === 'OWNER') && (
              <Link
                href={`/${params.tenant}/dashboard/events/create`}
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
              >
                Create Your First Event
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {recentEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-100"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-bold text-xl mb-2 text-gray-900">{event.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                      <span className="flex items-center gap-1">
                        📅 {new Date(event.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        👥 {event._count.registrations} {event._count.registrations === 1 ? 'registration' : 'registrations'}
                      </span>
                      <span className="flex items-center gap-1">
                        📸 {event._count.media} {event._count.media === 1 ? 'photo' : 'photos'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        event.status === 'PUBLISHED' 
                          ? 'bg-green-100 text-green-800' 
                          : event.status === 'DRAFT'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {event.status}
                      </span>
                      {event.visible && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                          Visible
                        </span>
                      )}
                    </div>
                  </div>
                  <Link
                    href={`/${params.tenant}/dashboard/events/${event.id}`}
                    className="ml-4 text-blue-600 hover:text-blue-700 font-semibold whitespace-nowrap"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

