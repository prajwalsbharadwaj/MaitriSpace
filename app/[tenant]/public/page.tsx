import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import Link from 'next/link'
import Image from 'next/image'
import TenantFooter from '@/components/TenantFooter'
import { withDatabaseErrorHandling } from '@/lib/db-error-handler'

interface PageProps {
  params: {
    tenant: string
  }
}

export default async function TenantPublicHomePage({ params }: PageProps) {
  // Get organization by slug with error handling
  const organization = await withDatabaseErrorHandling(
    () => prisma.organization.findUnique({
      where: { slug: params.tenant },
      include: {
        config: true,
      },
    })
  )

  if (!organization || !organization.isActive) {
    notFound()
  }

  // Get visible events with error handling
  const events = await withDatabaseErrorHandling(
    () => prisma.event.findMany({
      where: {
        organizationId: organization.id,
        visible: true,
        status: 'PUBLISHED',
      },
      orderBy: { date: 'desc' },
      take: 3,
    }),
    []
  ) || []

  // Get visible media count with error handling
  const mediaCount = await withDatabaseErrorHandling(
    () => prisma.media.count({
      where: {
        organizationId: organization.id,
        visible: true,
      },
    }),
    0
  ) || 0

  // Get contributions with error handling
  const contributions = await withDatabaseErrorHandling(
    () => prisma.contribution.findMany({
      where: {
        organizationId: organization.id,
        visible: true,
      },
      orderBy: { createdAt: 'desc' },
      take: 3,
    }),
    []
  ) || []

  const primaryColor = organization.config?.primaryColor || '#3B82F6'

  return (
    <div>
      {/* Hero Section */}
      <div
        className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20"
        style={{
          background: `linear-gradient(to right, ${primaryColor}, ${organization.config?.secondaryColor || primaryColor})`,
        }}
      >
        <div className="container mx-auto px-4 text-center">
          {organization.config?.logoUrl && (
            <div className="mb-6 flex justify-center">
              <div className="relative w-48 h-32">
                <Image
                  src={organization.config.logoUrl}
                  alt={organization.name}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          )}
          <h1 className="text-5xl font-bold mb-4">{organization.name}</h1>
          {organization.description && (
            <p className="text-xl max-w-2xl mx-auto opacity-90">
              {organization.description}
            </p>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* About Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          {organization.description ? (
            <div className="prose max-w-none">
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                {organization.description}
              </p>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <p className="text-gray-500">Organization information is being updated. Please check back soon.</p>
            </div>
          )}
        </section>

        {/* Events Section */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">Upcoming Events</h2>
            <Link
              href={`/${params.tenant}/public/events`}
              className="text-blue-600 hover:underline"
            >
              View All →
            </Link>
          </div>
          {events.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-12 text-center">
              <p className="text-gray-600 text-lg mb-2">No upcoming events scheduled</p>
              <p className="text-gray-500 text-sm">Check back soon for updates on our upcoming activities and programs.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
                >
                  <h3 className="font-bold text-xl mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4">
                    {new Date(event.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                  {event.description && (
                    <p className="text-gray-700 line-clamp-3">
                      {event.description}
                    </p>
                  )}
                  {event.location && (
                    <p className="text-sm text-gray-500 mt-2">
                      📍 {event.location}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Gallery Preview */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">Gallery</h2>
            <Link
              href={`/${params.tenant}/public/gallery`}
              className="text-blue-600 hover:underline"
            >
              View All →
            </Link>
          </div>
          {mediaCount === 0 ? (
            <div className="bg-gray-50 rounded-lg p-12 text-center">
              <p className="text-gray-600 text-lg mb-2">Gallery is being updated</p>
              <p className="text-gray-500 text-sm">Photos and videos from our events will be available here soon.</p>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-12 rounded-lg text-center border-2 border-dashed border-gray-300">
              <p className="text-gray-700 text-lg font-semibold mb-2">
                {mediaCount} {mediaCount === 1 ? 'photo' : 'photos'} available
              </p>
              <p className="text-gray-600 text-sm mb-6">Browse through our collection of event photos and videos</p>
              <Link
                href={`/${params.tenant}/public/gallery`}
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
              >
                Browse Gallery
              </Link>
            </div>
          )}
        </section>

        {/* Contributions */}
        {contributions.length > 0 && (
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Latest Contributions</h2>
            <div className="space-y-6">
              {contributions.map((contribution) => (
                <div
                  key={contribution.id}
                  className="bg-white p-6 rounded-lg shadow"
                >
                  <h3 className="font-bold text-xl mb-2">
                    {contribution.title}
                  </h3>
                  <p className="text-gray-700 line-clamp-3">
                    {contribution.content}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact Section */}
        <section className="bg-gray-50 p-8 rounded-lg">
          <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {organization.email && (
              <div>
                <h3 className="font-bold mb-2">Email</h3>
                <a
                  href={`mailto:${organization.email}`}
                  className="text-blue-600 hover:underline"
                >
                  {organization.email}
                </a>
              </div>
            )}
            {organization.phone && (
              <div>
                <h3 className="font-bold mb-2">Phone</h3>
                <a
                  href={`tel:${organization.phone}`}
                  className="text-blue-600 hover:underline"
                >
                  {organization.phone}
                </a>
              </div>
            )}
            {organization.address && (
              <div>
                <h3 className="font-bold mb-2">Address</h3>
                <p className="text-gray-700">{organization.address}</p>
              </div>
            )}
            {organization.website && (
              <div>
                <h3 className="font-bold mb-2">Website</h3>
                <a
                  href={organization.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {organization.website}
                </a>
              </div>
            )}
          </div>
        </section>
      </div>
      <TenantFooter tenantSlug={params.tenant} />
    </div>
  )
}

