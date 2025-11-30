import { NextRequest, NextResponse } from 'next/server'
import { withTenantAPI, requireAuth } from '@/lib/api-helpers'
import { canCreateEvent } from '@/lib/tenant'
import type { ApiResponse } from '@/lib/types'

/**
 * GET /api/events/check-limit?year=2024
 * Check if year has reached max events limit (tenant-aware)
 */
export async function GET(request: NextRequest) {
  return withTenantAPI(request, async ({ organizationId }) => {
    const searchParams = request.nextUrl.searchParams
    const yearParam = searchParams.get('year')

    if (!yearParam) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Year parameter is required',
        },
        { status: 400 }
      )
    }

    const year = parseInt(yearParam)
    if (isNaN(year)) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Invalid year parameter',
        },
        { status: 400 }
      )
    }

    // Use tenant-aware limit check
    const limitCheck = await canCreateEvent(organizationId, year)

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        allowed: limitCheck.allowed,
        currentCount: limitCheck.currentCount,
        maxAllowed: limitCheck.maxAllowed,
        reason: limitCheck.reason,
      },
    })
  })
}

