import { prisma } from '@/lib/db'
import Image from 'next/image'
import Link from 'next/link'
import { withDatabaseErrorHandling } from '@/lib/db-error-handler'

async function getVisibleMedia() {
  return await withDatabaseErrorHandling(
    () => prisma.media.findMany({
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
    }),
    []
  ) || []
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
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Platform Gallery</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Explore photos and videos from events organized by NGOs using maitriSpace. Visit individual organization pages to see their complete galleries.
        </p>
      </div>

      {media.length === 0 ? (
        <div className="bg-gray-50 rounded-xl p-12 text-center border-2 border-dashed border-gray-300">
          <div className="text-5xl mb-4">📸</div>
          <p className="text-gray-700 text-lg font-semibold mb-2">Gallery is being updated</p>
          <p className="text-gray-500">Check back soon or visit our <Link href="/portfolio" className="text-blue-600 hover:underline">client organizations</Link> to see their galleries.</p>
        </div>
      ) : (
        <div className="space-y-12">
          {years.map((year) => {
            const yearData = groupedMedia[year]
            const eventIds = Object.keys(yearData)

            return (
              <div key={year} className="bg-white rounded-xl shadow-md p-8 mb-8 border border-gray-100">
                <h2 className="text-3xl font-bold mb-6 text-gray-900">{year}</h2>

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
                              className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-all"
                            >
                              <Image
                                src={item.url}
                                alt={item.caption || eventTitle}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-300"
                              />
                              {item.caption && (
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                  <p className="text-white text-sm font-medium">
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

