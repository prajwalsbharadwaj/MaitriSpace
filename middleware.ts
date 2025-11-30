import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { UserRole } from '@prisma/client'

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const path = req.nextUrl.pathname

    // Extract tenant slug from path (e.g., /vgvt/dashboard)
    const pathSegments = path.split('/').filter(Boolean)
    const tenantSlug = pathSegments[0]
    const isTenantRoute = pathSegments.length > 1 && pathSegments[1] === 'dashboard'

    // Handle old /admin routes - redirect to tenant dashboard
    if (path.startsWith('/admin')) {
      if (token?.organizationId) {
        // Try to get tenant slug from session (would need to fetch org)
        // For now, redirect to login and let login handle redirect
        return NextResponse.redirect(new URL('/login', req.url))
      }
      return NextResponse.redirect(new URL('/login', req.url))
    }

    // Handle old /dashboard routes - redirect to tenant dashboard
    if (path.startsWith('/dashboard') && !isTenantRoute) {
      if (token?.organizationId) {
        // Redirect to tenant dashboard (would need org slug lookup)
        // For now, redirect to login
        return NextResponse.redirect(new URL('/login', req.url))
      }
      return NextResponse.redirect(new URL('/login', req.url))
    }

    // Protect tenant dashboard routes - require authentication
    if (isTenantRoute) {
      if (!token) {
        return NextResponse.redirect(new URL('/login', req.url))
      }

      // Verify user belongs to the tenant (organizationId matches)
      // Note: This is a basic check - full verification happens in API routes
      if (token.organizationId) {
        // Allow access - API routes will verify tenant ownership
        return NextResponse.next()
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const path = req.nextUrl.pathname

        // Public routes
        const publicRoutes = [
          '/api/auth',
          '/login',
          '/signup',
          '/onboard',
          '/',
        ]

        // Check if path is a public route
        if (publicRoutes.some(route => path === route || path.startsWith(route))) {
          return true
        }

        // Tenant public routes (e.g., /vgvt/public)
        const pathSegments = path.split('/').filter(Boolean)
        if (pathSegments.length >= 2 && pathSegments[1] === 'public') {
          return true // Public tenant pages
        }

        // Old public routes (legacy)
        if (
          path.startsWith('/about') ||
          path.startsWith('/gallery') ||
          path.startsWith('/contributions') ||
          path.startsWith('/contact') ||
          path.startsWith('/events')
        ) {
          return true
        }

        // Tenant dashboard routes require authentication
        if (pathSegments.length >= 2 && pathSegments[1] === 'dashboard') {
          return !!token
        }

        // Old dashboard/admin routes - redirect handled above
        if (path.startsWith('/dashboard') || path.startsWith('/admin')) {
          return !!token
        }

        // API routes - let them handle their own auth
        if (path.startsWith('/api')) {
          return true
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
    '/:tenant/dashboard/:path*',
    '/api/auth/assign-role',
  ],
}

