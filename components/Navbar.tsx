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
  ]

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity flex-shrink-0">
            <Image
              src="/logos/maitriSpace-logo.png"
              alt="maitriSpace"
              width={180}
              height={60}
              className="h-10 sm:h-12 w-auto"
              priority
            />
          </Link>
          
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 flex-shrink-0">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 transition-colors px-2 sm:px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-50 whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
            
            {session ? (
              <>
                {(() => {
                  // Get tenant slug from organizationId
                  const orgId = (session.user as any)?.organizationId
                  if (orgId) {
                    // For MVP, redirect to /dashboard which will handle the redirect
                    // This avoids a database query in the navbar
                    return (
                      <Link
                        href="/dashboard"
                        className="text-gray-700 hover:text-blue-600 transition-colors px-2 sm:px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-50 whitespace-nowrap"
                      >
                        Dashboard
                      </Link>
                    )
                  }
                  return null
                })()}
                <LogoutButton />
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-blue-600 transition-colors px-2 sm:px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-50 whitespace-nowrap"
                >
                  Login
                </Link>
                <Link
                  href="/onboard"
                  className="bg-blue-600 text-white px-3 sm:px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm whitespace-nowrap"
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

