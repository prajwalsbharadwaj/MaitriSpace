import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { prisma } from '@/lib/db'
import EventActions from '@/components/EventActions'

async function getEvents() {
  const events = await prisma.event.findMany({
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
}

export default async function DashboardEventsPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/login')
  }

  // Only ADMIN and ORGANIZER can manage events
  if (session.user.role !== 'ADMIN' && session.user.role !== 'ORGANIZER') {
    redirect('/dashboard')
  }

  const events = await getEvents()

  // Group events by year
  const eventsByYear = events.reduce((acc: any, event: any) => {
    const year = new Date(event.date).getFullYear()
    if (!acc[year]) {
      acc[year] = []
    }
    acc[year].push(event)
    return acc
  }, {})

  const years = Object.keys(eventsByYear).sort((a, b) => parseInt(b) - parseInt(a))

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold">Events Management</h1>
          <p className="text-gray-600 mt-2">
            Manage events. Maximum 3 visible events allowed per year.
          </p>
        </div>
        <Link href="/dashboard/events/create" className="btn-primary">
          + Create Event
        </Link>
      </div>

      {events.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg mb-4">No events created yet.</p>
          <Link href="/dashboard/events/create" className="btn-primary inline-block">
            Create Your First Event
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {years.map((year) => {
            const yearEvents = eventsByYear[year]
            const visibleCount = yearEvents.filter((e: any) => e.visible).length
            const totalCount = yearEvents.length

            return (
              <div key={year} className="card">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-semibold">{year}</h2>
                  <div className="text-sm text-gray-600">
                    <span className={visibleCount >= 3 ? 'text-red-600 font-semibold' : ''}>
                      {visibleCount} visible
                    </span>
                    {' / '}
                    <span>{totalCount} total</span>
                    {visibleCount >= 3 && (
                      <span className="ml-2 text-red-600">⚠️ Limit reached</span>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  {yearEvents.map((event: any) => (
                    <div
                      key={event.id}
                      className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-xl font-semibold">{event.title}</h3>
                            {!event.visible && (
                              <span className="px-2 py-1 text-xs bg-gray-200 text-gray-700 rounded">
                                Hidden
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 mb-2">
                            {new Date(event.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                          {event.description && (
                            <p className="text-gray-700 mb-2 line-clamp-2">
                              {event.description}
                            </p>
                          )}
                          <div className="flex gap-4 text-sm text-gray-500">
                            <span>{event._count.registrations} registrations</span>
                            <span>{event._count.media} media</span>
                            <span>Created by {event.createdBy.name}</span>
                          </div>
                        </div>
                        <EventActions eventId={event.id} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

