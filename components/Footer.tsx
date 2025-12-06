import Link from 'next/link'
import { footerData } from '@/lib/dummy-data'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 lg:gap-12">
          <div className="md:col-span-2">
            <h3 className="text-white font-bold text-xl mb-4">
              MaitriSpace
            </h3>
            <p className="text-sm leading-relaxed max-w-md text-gray-400">
              Empowering socially-driven organizations with intelligent, easy-to-use management tools. Transform your impact with comprehensive solutions.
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
              {footerData.support.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-1 text-sm">
              <a href={`mailto:${footerData.contact.email}`} className="text-gray-400 hover:text-white transition-colors block">
                {footerData.contact.email}
              </a>
              <a href={`tel:${footerData.contact.phone.replace(/\s/g, '')}`} className="text-gray-400 hover:text-white transition-colors block">
                {footerData.contact.phone}
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} MaitriSpace. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
