import Link from 'next/link'

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">Contact Us</h1>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
            <h2 className="text-2xl font-semibold mb-4">General Inquiries</h2>
            <p className="text-gray-700 mb-4">
              Have questions about maitriSpace or need help getting started? We&apos;re here to help.
            </p>
            <a
              href="mailto:support@maitrispace.com"
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              support@maitrispace.com
            </a>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
            <h2 className="text-2xl font-semibold mb-4">Technical Support</h2>
            <p className="text-gray-700 mb-4">
              Experiencing technical issues? Our support team is ready to assist you.
            </p>
            <a
              href="mailto:tech@maitrispace.com"
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              tech@maitrispace.com
            </a>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border border-blue-200 text-center">
          <h2 className="text-2xl font-semibold mb-4">Ready to Get Started?</h2>
          <p className="text-gray-700 mb-6">
            Create your organization account and start managing your NGO operations today.
          </p>
          <Link
            href="/onboard"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
          >
            Create Your Organization
          </Link>
        </div>
      </div>
    </div>
  )
}

