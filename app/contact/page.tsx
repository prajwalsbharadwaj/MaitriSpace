import { getContactContent } from '@/lib/content'

export default function ContactPage() {
  const content = getContactContent()

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">{content.title}</h1>
      
      {content.sections.map((section, index) => (
        <section key={index} className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{section.header}</h2>
          <div className="prose max-w-none">
            <p className="whitespace-pre-line text-gray-700">{section.body}</p>
          </div>
        </section>
      ))}
    </div>
  )
}

