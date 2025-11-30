/**
 * API Helpers for Multi-Tenant Platform
 * Utilities for tenant-aware API routes
 */

import { getServerSession } from 'next-auth'
import { authOptions } from './auth'
import { prisma } from './db'
import { getTenantContext } from './tenant'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { isDatabaseConnectionError, getDatabaseErrorMessage } from './db-error-handler'

/**
 * Get organization ID from request
 * Priority: session > query param > path param
 */
export async function getOrganizationIdFromRequest(
  request: NextRequest
): Promise<string | null> {
  // 1. Try session (authenticated users)
  const session = await getServerSession(authOptions)
  if (session?.user?.organizationId) {
    return session.user.organizationId as string
  }

  // 2. Try query parameter
  const orgId = request.nextUrl.searchParams.get('orgId')
  if (orgId) return orgId

  // 3. Try path parameter (for [tenant] routes)
  const pathSegments = request.nextUrl.pathname.split('/').filter(Boolean)
  if (pathSegments.length > 0) {
    const tenantSlug = pathSegments[0]
    try {
      const org = await prisma.organization.findUnique({
        where: { slug: tenantSlug },
        select: { id: true },
      })
      if (org) return org.id
    } catch (error) {
      // Silently fail if database is unavailable
      console.error('Error fetching organization by slug:', error)
    }
  }

  return null
}

/**
 * Require authentication and return user with organization context
 */
export async function requireAuth(request: NextRequest): Promise<{
  user: { id: string; organizationId: string; role: string }
  organizationId: string
} | null> {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    return null
  }

  const organizationId = session.user.organizationId as string

  if (!organizationId) {
    return null
  }

  return {
    user: {
      id: session.user.id,
      organizationId,
      role: session.user.role,
    },
    organizationId,
  }
}

/**
 * Require specific role(s)
 */
export function requireRole(
  userRole: string,
  allowedRoles: string[]
): boolean {
  return allowedRoles.includes(userRole)
}

/**
 * Wrapper for tenant-aware API routes
 * Automatically enforces tenant isolation
 */
export async function withTenantAPI<T>(
  request: NextRequest,
  handler: (params: {
    organizationId: string
    user?: { id: string; role: string }
    tenantContext: Awaited<ReturnType<typeof getTenantContext>>
  }) => Promise<NextResponse<T>>
): Promise<NextResponse> {
  try {
    // Get organization ID
    const organizationId = await getOrganizationIdFromRequest(request)

    if (!organizationId) {
      return NextResponse.json(
        { error: 'Organization context required' },
        { status: 400 }
      )
    }

    // Get tenant context
    const tenantContext = await getTenantContext(organizationId)

    if (!tenantContext) {
      return NextResponse.json(
        { error: 'Organization not found or inactive' },
        { status: 404 }
      )
    }

    // Get authenticated user (optional for public routes)
    const auth = await requireAuth(request)
    const user = auth?.user

    // If route requires auth but user is not authenticated
    // (This can be customized per route)

    return handler({
      organizationId,
      user: user || undefined,
      tenantContext,
    })
  } catch (error: any) {
    console.error('Tenant API error:', error)
    
    // Handle database connection errors specifically
    if (isDatabaseConnectionError(error)) {
      return NextResponse.json(
        { 
          error: 'Database connection unavailable. Please check your database configuration.',
          details: getDatabaseErrorMessage(error)
        },
        { status: 503 } // Service Unavailable
      )
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * Get tenant slug from request path
 */
export function getTenantSlugFromPath(pathname: string): string | null {
  const segments = pathname.split('/').filter(Boolean)
  return segments[0] || null
}

