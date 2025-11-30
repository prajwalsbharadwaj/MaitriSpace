import Hero from '@/components/Hero'
import { getHomeContent } from '@/lib/content'

export default async function Home() {
  const content = getHomeContent()

  return (
    <div className="flex flex-col">
      <Hero 
        title={content.sections[0].header}
        description={content.sections[0].body}
      />
      
      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">{content.sections[1].header}</h2>
            <p className="text-gray-700">{content.sections[1].body}</p>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold mb-4">{content.sections[2].header}</h2>
            <p className="text-gray-700">{content.sections[2].body}</p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">{content.sections[3].header}</h2>
          <p className="text-gray-700">Stay tuned for upcoming events and activities.</p>
        </div>
      </section>
    </div>
  )
}

