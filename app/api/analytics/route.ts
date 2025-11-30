import { NextRequest, NextResponse } from 'next/server'
import { getEventAnalytics, getYearlyAnalytics } from '@/lib/services/analytics.service'
import { withTenantAPI, requireAuth, requireRole } from '@/lib/api-helpers'
import { prisma } from '@/lib/db'
import type { ApiResponse } from '@/lib/types'

/**
 * GET /api/analytics?eventId=xxx or ?year=2024
 * Get analytics for an event or year (tenant-aware)
 */
export async function GET(request: NextRequest) {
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

    // Check permissions - ADMIN, ORGANIZER, or OWNER can view analytics
    if (!requireRole(user.role, ['ADMIN', 'ORGANIZER', 'OWNER'])) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Insufficient permissions',
        },
        { status: 403 }
      )
    }

    const searchParams = request.nextUrl.searchParams
    const eventId = searchParams.get('eventId')
    const year = searchParams.get('year')

    if (eventId) {
      // Verify event belongs to tenant
      const event = await prisma.event.findFirst({
        where: {
          id: eventId,
          organizationId, // CRITICAL: Tenant isolation
        },
      })

      if (!event) {
        return NextResponse.json<ApiResponse>(
          {
            success: false,
            error: 'Event not found or does not belong to your organization',
          },
          { status: 404 }
        )
      }

      const analytics = await getEventAnalytics(eventId, organizationId)
      return NextResponse.json<ApiResponse>({
        success: true,
        data: analytics,
      })
    }

    if (year) {
      const yearNum = parseInt(year)
      if (isNaN(yearNum)) {
        return NextResponse.json<ApiResponse>(
          {
            success: false,
            error: 'Invalid year parameter',
          },
          { status: 400 }
        )
      }

      const analytics = await getYearlyAnalytics(yearNum, organizationId)
      return NextResponse.json<ApiResponse>({
        success: true,
        data: analytics,
      })
    }

    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Either eventId or year parameter is required',
      },
      { status: 400 }
    )
  })
}

