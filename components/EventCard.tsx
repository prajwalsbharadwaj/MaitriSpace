interface EventCardProps {
  title: string
  date?: string
  location?: string
  description?: string
  imageUrl?: string
}

export default function EventCard({ 
  title, 
  date, 
  location, 
  description,
  imageUrl 
}: EventCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {imageUrl && (
        <div className="h-48 bg-gray-200">
          <img 
            src={imageUrl} 
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        
        {date && (
          <p className="text-sm text-gray-600 mb-1">
            📅 {date}
          </p>
        )}
        
        {location && (
          <p className="text-sm text-gray-600 mb-2">
            📍 {location}
          </p>
        )}
        
        {description && (
          <p className="text-gray-700 mt-3">{description}</p>
        )}
      </div>
    </div>
  )
}

