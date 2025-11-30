import Link from 'next/link'
import Image from 'next/image'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { signOut } from 'next-auth/react'
import LogoutButton from './LogoutButton'

export default async function Navbar() {
  const session = await getServerSession(authOptions)

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/portfolio', label: 'Our Clients' },
    { href: '/onboard', label: 'Get Started' },
  ]

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <Image
              src="/logos/maitriSpace-logo.png"
              alt="maitriSpace"
              width={180}
              height={60}
              className="h-12 w-auto"
              priority
            />
          </Link>
          
          <div className="flex items-center space-x-1 sm:space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 transition-colors px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-50"
              >
                {item.label}
              </Link>
            ))}
            
            {session ? (
              <>
                <Link
                  href={`/${(session.user as any)?.organizationId ? 'dashboard' : '/login'}`}
                  className="text-gray-700 hover:text-blue-600 transition-colors px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-50"
                >
                  Dashboard
                </Link>
                <LogoutButton />
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-blue-600 transition-colors px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-50"
                >
                  Login
                </Link>
                <Link
                  href="/onboard"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

