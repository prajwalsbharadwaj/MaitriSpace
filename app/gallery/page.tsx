import { prisma } from '@/lib/db'
import Image from 'next/image'

async function getVisibleMedia() {
  const media = await prisma.media.findMany({
    where: {
      visible: true,
    },
    include: {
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

export default async function GalleryPage() {
  const media = await getVisibleMedia()

  // Group media by year and event
  const groupedMedia: Record<number, Record<string, { eventTitle: string; items: any[] }>> = {}

  media.forEach((item) => {
    const year = item.event?.year || new Date(item.createdAt).getFullYear()
    const eventId = item.eventId || 'unassigned'
    const eventTitle = item.event?.title || 'General Gallery'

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

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Gallery</h1>
      <p className="text-lg text-gray-700 mb-8">
        Demonstration Videos and Photos from VGVT events including Sciencebition exhibitions, 
        workshops, camps, and school programs.
      </p>

      {media.length === 0 ? (
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <p className="text-gray-600 text-lg">No media available at this time.</p>
          <p className="text-gray-500 mt-2">Check back soon for new photos and videos!</p>
        </div>
      ) : (
        <div className="space-y-12">
          {years.map((year) => {
            const yearData = groupedMedia[year]
            const eventIds = Object.keys(yearData)

            return (
              <div key={year} className="card">
                <h2 className="text-3xl font-semibold mb-6">{year}</h2>

                <div className="space-y-8">
                  {eventIds.map((eventId) => {
                    const { eventTitle, items } = yearData[eventId]

                    return (
                      <div key={eventId} className="border-t border-gray-200 pt-6">
                        <h3 className="text-2xl font-medium mb-4">{eventTitle}</h3>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          {items.map((item) => (
                            <div
                              key={item.id}
                              className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group cursor-pointer"
                            >
                              <img
                                src={item.url}
                                alt={item.caption || eventTitle}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                              />
                              {item.caption && (
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 flex items-center justify-center">
                                  <p className="text-white text-sm px-4 opacity-0 group-hover:opacity-100 transition-opacity text-center">
                                    {item.caption}
                                  </p>
                                </div>
                              )}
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

