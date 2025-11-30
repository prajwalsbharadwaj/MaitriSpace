import Link from 'next/link'
import { prisma } from '@/lib/db'

async function getEvents() {
  try {
    // Fetch only visible events for public page
    const events = await prisma.event.findMany({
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
    })

    return events
  } catch (error) {
    console.error('Error fetching events:', error)
    return []
  }
}

export default async function EventsPage() {
  const events = await getEvents()

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Upcoming Events</h1>
      
      {events.length === 0 ? (
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <p className="text-gray-600 text-lg">No events scheduled at this time.</p>
          <p className="text-gray-500 mt-2">Check back soon for upcoming events!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event: any) => (
            <div key={event.id} className="card-hover">
              <div className="mb-4">
                <h3 className="text-2xl font-semibold mb-2">{event.title}</h3>
                <p className="text-gray-600 mb-4">
                  {new Date(event.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              
              {event.description && (
                <p className="text-gray-700 mb-4 line-clamp-3">
                  {event.description}
                </p>
              )}
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>
                  {event._count.registrations} registration{event._count.registrations !== 1 ? 's' : ''}
                </span>
                <span>
                  {event._count.media} media file{event._count.media !== 1 ? 's' : ''}
                </span>
              </div>
              
              <Link
                href={`/events/${event.id}`}
                className="text-primary-600 hover:text-primary-700 font-medium"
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

