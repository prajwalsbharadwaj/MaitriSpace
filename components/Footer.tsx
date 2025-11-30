import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 lg:gap-12">
          <div className="md:col-span-2">
            <h3 className="text-white font-bold text-xl mb-4">
              maitriSpace
            </h3>
            <p className="text-sm leading-relaxed max-w-md text-gray-400">
              Empowering NGOs with powerful management tools. Manage events, media, contributions, and engage with your community all in one platform.
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/portfolio" className="text-gray-400 hover:text-white transition-colors">
                  Our Clients
                </Link>
              </li>
              <li>
                <Link href="/onboard" className="text-gray-400 hover:text-white transition-colors">
                  Get Started
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-gray-400 hover:text-white transition-colors">
                  Login
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/onboard" className="text-gray-400 hover:text-white transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <a href="mailto:support@maitrispace.com" className="text-gray-400 hover:text-white transition-colors">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} maitriSpace. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
