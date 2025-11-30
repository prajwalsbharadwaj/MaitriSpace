import Link from 'next/link'
import { prisma } from '@/lib/db'
import { withDatabaseErrorHandling } from '@/lib/db-error-handler'

async function getEvents() {
  return await withDatabaseErrorHandling(
    () => prisma.event.findMany({
      where: {
        visible: true,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        _count: {
          select: {
            registrations: true,
            media: true,
          },
        },
      },
      orderBy: {
        date: 'desc',
      },
    }),
    []
  ) || []
}

export default async function EventsPage() {
  const events = await getEvents()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Events Across Our Platform</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover events from NGOs using maitriSpace. Visit individual organization pages to see their full event calendar.
        </p>
      </div>
      
      {events.length === 0 ? (
        <div className="bg-gray-50 rounded-xl p-12 text-center border-2 border-dashed border-gray-300">
          <div className="text-5xl mb-4">📅</div>
          <p className="text-gray-700 text-lg font-semibold mb-2">No events scheduled at this time</p>
          <p className="text-gray-500">Check back soon or visit our <Link href="/portfolio" className="text-blue-600 hover:underline">client organizations</Link> to see their events.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event: any) => (
            <div key={event.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-6 border border-gray-100">
              <div className="mb-4">
                <h3 className="text-xl font-bold mb-3 text-gray-900">{event.title}</h3>
                <p className="text-gray-600 mb-4 flex items-center gap-2">
                  <span>📅</span>
                  <span>
                    {new Date(event.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </p>
              </div>
              
              {event.description && (
                <p className="text-gray-700 mb-4 line-clamp-3 leading-relaxed">
                  {event.description}
                </p>
              )}
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4 pt-4 border-t border-gray-100">
                <span className="flex items-center gap-1">
                  👥 {event._count.registrations} {event._count.registrations === 1 ? 'registration' : 'registrations'}
                </span>
                <span className="flex items-center gap-1">
                  📸 {event._count.media} {event._count.media === 1 ? 'photo' : 'photos'}
                </span>
              </div>
              
              <Link
                href={`/events/${event.id}`}
                className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center gap-1"
              >
                View Details →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

