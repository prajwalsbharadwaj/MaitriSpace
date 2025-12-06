import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">About maitriSpace</h1>
        
        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              maitriSpace is dedicated to empowering non-profit organizations with the tools they need to make a meaningful impact in their communities. We believe that every NGO, regardless of size, should have access to professional-grade management tools that help them focus on what matters most—their mission.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold mb-4">What We Offer</h2>
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              Our platform provides comprehensive solutions for event management, media organization, community engagement, and content sharing. Whether you&apos;re organizing a small local event or managing a large-scale initiative, maitriSpace adapts to your needs.
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 text-lg">
              <li>Streamlined event creation and management</li>
              <li>Beautiful media galleries to showcase your work</li>
              <li>Community engagement tools</li>
              <li>Customizable branding and settings</li>
              <li>Secure, multi-tenant architecture</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold mb-4">Join Our Community</h2>
            <p className="text-gray-700 leading-relaxed text-lg mb-6">
              We&apos;re proud to support NGOs across various sectors. <Link href="/portfolio" className="text-blue-600 hover:underline font-semibold">View our clients</Link> to see the amazing organizations using maitriSpace to amplify their impact.
            </p>
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <p className="text-gray-700 mb-4">
                Ready to get started? Create your organization account in minutes.
              </p>
              <Link
                href="/onboard"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
              >
                Get Started
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

