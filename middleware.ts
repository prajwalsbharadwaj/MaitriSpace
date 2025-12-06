import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getTenantContextBySlug } from '@/lib/tenant'

// Cache for tenant lookups (in-memory, resets on server restart)
const tenantCache = new Map<string, { exists: boolean; timestamp: number }>()
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

async function validateTenantSlug(slug: string): Promise<boolean> {
  // Check cache first
  const cached = tenantCache.get(slug)
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.exists
  }

  // Validate tenant exists
  try {
    const tenantContext = await getTenantContextBySlug(slug)
    const exists = !!tenantContext
    tenantCache.set(slug, { exists, timestamp: Date.now() })
    return exists
  } catch (error) {
    // On error, assume tenant doesn't exist
    tenantCache.set(slug, { exists: false, timestamp: Date.now() })
    return false
  }
}

export default withAuth(
  async function middleware(req: NextRequest) {
    const token = req.nextauth.token
    const path = req.nextUrl.pathname

    // Extract tenant slug from path (e.g., /vgvt/dashboard)
    const pathSegments = path.split('/').filter(Boolean)
    const tenantSlug = pathSegments[0]
    const isTenantRoute = pathSegments.length > 1 && pathSegments[1] === 'dashboard'
    const isTenantPublicRoute = pathSegments.length > 1 && pathSegments[1] === 'public'

    // Handle old /admin routes - redirect to login
    if (path.startsWith('/admin')) {
      return NextResponse.redirect(new URL('/login', req.url))
    }

    // Handle old /dashboard routes - redirect to login
    if (path.startsWith('/dashboard') && !isTenantRoute) {
      return NextResponse.redirect(new URL('/login', req.url))
    }

    // Validate tenant slug for tenant routes
    if (tenantSlug && (isTenantRoute || isTenantPublicRoute)) {
      // Skip validation for known public routes
      const publicRoutes = ['api', 'login', 'signup', 'onboard', 'about', 'portfolio', 'contact', 'gallery', 'events', 'contributions']
      if (!publicRoutes.includes(tenantSlug)) {
        const tenantExists = await validateTenantSlug(tenantSlug)
        if (!tenantExists) {
          // Tenant doesn't exist - redirect to 404
          return NextResponse.rewrite(new URL('/not-found', req.url))
        }
      }
    }

    // Protect tenant dashboard routes - require authentication
    if (isTenantRoute) {
      if (!token) {
        return NextResponse.redirect(new URL('/login', req.url))
      }

      // Verify user belongs to the tenant (organizationId matches)
      // Note: Full verification happens in API routes
      if (token.organizationId) {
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
          '/about',
          '/portfolio',
          '/contact',
          '/gallery',
          '/events',
          '/contributions',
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

        // Tenant dashboard routes require authentication
        if (pathSegments.length >= 2 && pathSegments[1] === 'dashboard') {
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
    '/:tenant/public/:path*',
    '/api/auth/assign-role',
  ],
}
