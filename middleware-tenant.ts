/**
 * Multi-Tenant Middleware
 * Enforces tenant isolation and context
 */

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from './lib/auth'
import { getTenantContext, validateTenantAccess } from './lib/tenant'

/**
 * Extract organization ID from request
 * Priority:
 * 1. From session (user's organization)
 * 2. From query param (?orgId=...)
 * 3. From subdomain
 * 4. From path (/org-slug/...)
 */
export async function extractOrganizationId(request: NextRequest): Promise<string | null> {
  // Try query parameter first (for API routes)
  const orgId = request.nextUrl.searchParams.get('orgId')
  if (orgId) return orgId

  // Try subdomain
  const hostname = request.headers.get('host') || ''
  const subdomain = hostname.split('.')[0]
  if (subdomain && subdomain !== 'www' && subdomain !== 'localhost') {
    // Look up organization by subdomain (would need slug mapping)
    // For now, return null and handle in route
  }

  // Try path-based routing (/org-slug/...)
  const pathSegments = request.nextUrl.pathname.split('/').filter(Boolean)
  if (pathSegments.length > 0) {
    // First segment might be org slug
    // Would need to look up organization by slug
  }

  // For authenticated routes, get from session
  const session = await getServerSession(authOptions)
  if (session?.user?.organizationId) {
    return session.user.organizationId as string
  }

  return null
}

/**
 * Tenant-aware middleware wrapper
 * Validates tenant context and adds to request
 */
export async function withTenant(
  request: NextRequest,
  handler: (req: NextRequest, organizationId: string) => Promise<NextResponse>
): Promise<NextResponse> {
  const organizationId = await extractOrganizationId(request)

  if (!organizationId) {
    return NextResponse.json(
      { error: 'Organization context required' },
      { status: 400 }
    )
  }

  // Validate organization exists and is active
  const tenantContext = await getTenantContext(organizationId)
  if (!tenantContext) {
    return NextResponse.json(
      { error: 'Organization not found or inactive' },
      { status: 404 }
    )
  }

  // For authenticated routes, validate user belongs to organization
  const session = await getServerSession(authOptions)
  if (session?.user) {
    const hasAccess = await validateTenantAccess(session.user.id, organizationId)
    if (!hasAccess) {
      return NextResponse.json(
        { error: 'Access denied: User does not belong to this organization' },
        { status: 403 }
      )
    }
  }

  return handler(request, organizationId)
}

