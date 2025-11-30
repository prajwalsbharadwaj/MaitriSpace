import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { UserRole } from '@prisma/client'

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const path = req.nextUrl.pathname

    // Protect /admin routes - Admin only
    if (path.startsWith('/admin')) {
      if (token?.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/dashboard', req.url))
      }
    }

    // Protect /dashboard routes - All authenticated users
    if (path.startsWith('/dashboard')) {
      if (!token) {
        return NextResponse.redirect(new URL('/login', req.url))
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const path = req.nextUrl.pathname

        // Public routes
        if (
          path.startsWith('/api/auth') ||
          path === '/login' ||
          path === '/signup' ||
          path === '/' ||
          path.startsWith('/about') ||
          path.startsWith('/gallery') ||
          path.startsWith('/contributions') ||
          path.startsWith('/contact')
        ) {
          return true
        }

        // Protected routes require authentication
        if (path.startsWith('/dashboard') || path.startsWith('/admin')) {
          return !!token
        }

        return true
      },
    },
  }
)

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',
    '/api/auth/assign-role',
  ],
}

