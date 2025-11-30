import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import MediaToggleButton from '@/components/MediaToggleButton'

async function getMedia() {
  const media = await prisma.media.findMany({
    include: {
      uploadedBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      event: {
        select: {
          id: true,
          title: true,
          date: true,
          year: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  return media
}

export default async function AdminMediaPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/login')
  }

  if (session.user.role !== 'ADMIN') {
    redirect('/dashboard')
  }

  const media = await getMedia()

  // Group media by year and event
  const groupedMedia: Record<number, Record<string, { eventTitle: string; items: any[] }>> = {}

  media.forEach((item) => {
    const year = item.event?.year || new Date(item.createdAt).getFullYear()
    const eventId = item.eventId || 'unassigned'
    const eventTitle = item.event?.title || 'Unassigned'

    if (!groupedMedia[year]) {
      groupedMedia[year] = {}
    }

    if (!groupedMedia[year][eventId]) {
      groupedMedia[year][eventId] = {
        eventTitle,
        items: [],
      }
    }

    groupedMedia[year][eventId].items.push(item)
  })

  const years = Object.keys(groupedMedia)
    .map(Number)
    .sort((a, b) => b - a)

  const visibleCount = media.filter((m) => m.visible).length
  const hiddenCount = media.filter((m) => !m.visible).length

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Media Management</h1>
        <div className="flex gap-4 text-sm">
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded">
            {visibleCount} Visible
          </span>
          <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded">
            {hiddenCount} Hidden
          </span>
          <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded">
            {media.length} Total
          </span>
        </div>
      </div>

      {media.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg">No media uploaded yet.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {years.map((year) => {
            const yearData = groupedMedia[year]
            const eventIds = Object.keys(yearData)

            return (
              <div key={year} className="card">
                <h2 className="text-2xl font-semibold mb-6">{year}</h2>

                <div className="space-y-6">
                  {eventIds.map((eventId) => {
                    const { eventTitle, items } = yearData[eventId]

                    return (
                      <div key={eventId} className="border-t border-gray-200 pt-6">
                        <h3 className="text-xl font-medium mb-4">{eventTitle}</h3>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          {items.map((item) => (
                            <div
                              key={item.id}
                              className={`border-2 rounded-lg overflow-hidden ${
                                item.visible
                                  ? 'border-green-500'
                                  : 'border-gray-300 opacity-75'
                              }`}
                            >
                              <div className="relative aspect-square bg-gray-100">
                                <img
                                  src={item.url}
                                  alt={item.caption || 'Media'}
                                  className="w-full h-full object-cover"
                                />
                                {!item.visible && (
                                  <div className="absolute top-2 right-2 bg-gray-800 text-white text-xs px-2 py-1 rounded">
                                    Hidden
                                  </div>
                                )}
                              </div>
                              <div className="p-3">
                                {item.caption && (
                                  <p className="text-sm text-gray-700 mb-2 line-clamp-2">
                                    {item.caption}
                                  </p>
                                )}
                                <div className="flex items-center justify-between">
                                  <MediaToggleButton
                                    mediaId={item.id}
                                    currentVisible={item.visible}
                                  />
                                  <span className="text-xs text-gray-500">
                                    {new Date(item.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">
                                  By {item.uploadedBy.name}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

