import { NextRequest, NextResponse } from 'next/server'
import { withTenantAPI, requireAuth, requireRole } from '@/lib/api-helpers'
import { prisma } from '@/lib/db'
import type { ApiResponse } from '@/lib/types'

/**
 * GET /api/organizations/[id]/config
 * Get tenant configuration (tenant-aware)
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withTenantAPI(request, async ({ organizationId, user }) => {
    // Require authentication
    if (!user) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Unauthorized',
        },
        { status: 401 }
      )
    }

    // Verify organization ID matches
    if (params.id !== organizationId) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Access denied',
        },
        { status: 403 }
      )
    }

    // Only ADMIN or OWNER can view config
    if (!requireRole(user.role, ['ADMIN', 'OWNER'])) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Insufficient permissions',
        },
        { status: 403 }
      )
    }

    const config = await prisma.tenantConfig.findUnique({
      where: { organizationId },
      include: {
        organization: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    })

    if (!config) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Configuration not found',
        },
        { status: 404 }
      )
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      data: config,
    })
  })
}

/**
 * PATCH /api/organizations/[id]/config
 * Update tenant configuration (tenant-aware)
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withTenantAPI(request, async ({ organizationId, user }) => {
    // Require authentication
    if (!user) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Unauthorized',
        },
        { status: 401 }
      )
    }

    // Verify organization ID matches
    if (params.id !== organizationId) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Access denied',
        },
        { status: 403 }
      )
    }

    // Only ADMIN or OWNER can update config
    if (!requireRole(user.role, ['ADMIN', 'OWNER'])) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Insufficient permissions',
        },
        { status: 403 }
      )
    }

    const body = await request.json()
    const {
      primaryColor,
      secondaryColor,
      logoUrl,
      faviconUrl,
      maxEventsPerYear,
      maxSessionsPerEvent,
      maxMediaPerEvent,
      autoApproveMedia,
      autoApproveEvents,
      enableRegistrations,
      enableVolunteers,
      enableSchools,
      enableAnalytics,
    } = body

    // Prepare update data
    const updateData: any = {}

    if (primaryColor !== undefined) updateData.primaryColor = primaryColor
    if (secondaryColor !== undefined) updateData.secondaryColor = secondaryColor
    if (logoUrl !== undefined) updateData.logoUrl = logoUrl
    if (faviconUrl !== undefined) updateData.faviconUrl = faviconUrl
    if (maxEventsPerYear !== undefined) updateData.maxEventsPerYear = maxEventsPerYear
    if (maxSessionsPerEvent !== undefined) updateData.maxSessionsPerEvent = maxSessionsPerEvent
    if (maxMediaPerEvent !== undefined) updateData.maxMediaPerEvent = maxMediaPerEvent
    if (autoApproveMedia !== undefined) updateData.autoApproveMedia = autoApproveMedia
    if (autoApproveEvents !== undefined) updateData.autoApproveEvents = autoApproveEvents
    if (enableRegistrations !== undefined) updateData.enableRegistrations = enableRegistrations
    if (enableVolunteers !== undefined) updateData.enableVolunteers = enableVolunteers
    if (enableSchools !== undefined) updateData.enableSchools = enableSchools
    if (enableAnalytics !== undefined) updateData.enableAnalytics = enableAnalytics

    const updatedConfig = await prisma.tenantConfig.update({
      where: { organizationId },
      data: updateData,
      include: {
        organization: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      data: updatedConfig,
      message: 'Configuration updated successfully',
    })
  })
}

