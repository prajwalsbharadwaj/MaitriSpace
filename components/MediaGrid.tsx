import Link from 'next/link'

interface Album {
  id: string
  title: string
  year?: string
  location?: string | null
  externalUrl?: string
  thumbnailUrl?: string | null
}

interface MediaGridProps {
  albums: Album[]
}

export default function MediaGrid({ albums }: MediaGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {albums.map((album) => (
        <div
          key={album.id}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
        >
          {album.thumbnailUrl ? (
            <div className="h-48 bg-gray-200">
              <img
                src={album.thumbnailUrl}
                alt={album.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
              <span className="text-white text-4xl">📷</span>
            </div>
          )}
          
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-2">{album.title}</h3>
            
            <div className="flex flex-wrap gap-2 text-sm text-gray-600 mb-4">
              {album.year && (
                <span className="bg-gray-100 px-2 py-1 rounded">{album.year}</span>
              )}
              {album.location && (
                <span className="bg-gray-100 px-2 py-1 rounded">{album.location}</span>
              )}
            </div>
            
            {album.externalUrl ? (
              <a
                href={album.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-primary-600 hover:text-primary-700 font-medium"
              >
                View Album →
              </a>
            ) : (
              <Link
                href={`/gallery/${album.id}`}
                className="inline-block text-primary-600 hover:text-primary-700 font-medium"
              >
                View Album →
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

