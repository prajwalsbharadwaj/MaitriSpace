import { NextRequest, NextResponse } from 'next/server'
import { getEventAnalytics, getYearlyAnalytics } from '@/lib/services/analytics.service'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { hasPermission } from '@/lib/services/access-control.service'
import { prisma } from '@/lib/db'
import type { ApiResponse } from '@/lib/types'

/**
 * GET /api/analytics?eventId=xxx or ?year=2024
 * Get analytics for an event or year
 */
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Unauthorized',
        },
        { status: 401 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'User not found',
        },
        { status: 404 }
      )
    }

    // Check permissions (simplified - just check role)
    if (user.role !== 'ADMIN' && user.role !== 'ORGANIZER') {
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
      const analytics = await getEventAnalytics(eventId)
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

      const analytics = await getYearlyAnalytics(yearNum)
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
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Failed to fetch analytics',
      },
      { status: 500 }
    )
  }
}

