import { prisma } from '@/lib/db'
import Link from 'next/link'
import Image from 'next/image'
import { withDatabaseErrorHandling } from '@/lib/db-error-handler'

export default async function PortfolioPage() {
  // Get all active organizations with error handling
  const organizations = await withDatabaseErrorHandling(
    () => prisma.organization.findMany({
      where: {
        isActive: true,
      },
      include: {
        config: {
          select: {
            logoUrl: true,
            primaryColor: true,
          },
        },
        _count: {
          select: {
            events: true,
            media: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    }),
    [] // Fallback to empty array
  ) || []

  // Check if this is a database error (organizations is null) or just empty
  const hasDatabaseError = organizations === null
  
  if (hasDatabaseError || organizations.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Our Clients</h1>
        {hasDatabaseError ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 max-w-2xl mx-auto">
            <p className="text-yellow-800 font-semibold mb-2">Database Connection Issue</p>
            <p className="text-yellow-700 mb-4">
              Unable to connect to the database. Please ensure your database server is running and check your configuration.
            </p>
            <p className="text-sm text-yellow-600">
              Check your <code className="bg-yellow-100 px-2 py-1 rounded">.env</code> file and ensure <code className="bg-yellow-100 px-2 py-1 rounded">DATABASE_URL</code> is correctly configured.
            </p>
          </div>
        ) : (
          <>
            <p className="text-gray-600">No organizations yet. Be the first!</p>
            <Link
              href="/onboard"
              className="mt-4 inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Get Started
            </Link>
          </>
        )}
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Clients</h1>
        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover the amazing NGOs using maitriSpace to make a difference in their communities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {organizations.map((org) => (
          <Link
            key={org.id}
            href={`/${org.slug}/public`}
            className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 p-8 transform hover:-translate-y-2 border border-gray-100"
          >
            <div className="flex flex-col items-center text-center">
              {org.config?.logoUrl ? (
                <div className="relative w-40 h-40 mb-6 rounded-2xl overflow-hidden bg-gray-50 p-4">
                  <Image
                    src={org.config.logoUrl}
                    alt={org.name}
                    fill
                    className="object-contain"
                  />
                </div>
              ) : (
                <div
                  className="w-40 h-40 mb-6 rounded-2xl flex items-center justify-center text-white text-4xl font-bold shadow-lg"
                  style={{
                    backgroundColor: org.config?.primaryColor || '#3B82F6',
                  }}
                >
                  {org.name.charAt(0)}
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-3 text-gray-900">{org.name}</h3>
              
              {org.description && (
                <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed min-h-[4.5rem]">
                  {org.description}
                </p>
              )}

              <div className="flex gap-6 text-sm text-gray-500 mt-auto mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-lg">📅</span>
                  <span className="font-medium">{org._count.events} {org._count.events === 1 ? 'event' : 'events'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">📸</span>
                  <span className="font-medium">{org._count.media} {org._count.media === 1 ? 'photo' : 'photos'}</span>
                </div>
              </div>

              <div className="mt-4 text-blue-600 font-semibold text-lg group-hover:text-blue-700">
                Visit Site →
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center mt-16 pt-12 border-t border-gray-200">
        <p className="text-xl text-gray-600 mb-6">Want to join our portfolio?</p>
        <Link
          href="/onboard"
          className="bg-blue-600 text-white px-10 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-block text-lg"
        >
          Get Started
        </Link>
      </div>
    </div>
  )
}

