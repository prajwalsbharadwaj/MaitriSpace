import { NextRequest, NextResponse } from 'next/server'
import { checkEventYearLimit } from '@/lib/utils/validation'
import type { ApiResponse } from '@/lib/types'

/**
 * GET /api/events/check-limit?year=2024
 * Check if year has reached max events limit
 */
export async function GET(request: NextRequest) {
  try {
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

    const limit = await checkEventYearLimit(year)

    return NextResponse.json<ApiResponse>({
      success: true,
      data: limit,
    })
  } catch (error) {
    console.error('Error checking event limit:', error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Failed to check event limit',
      },
      { status: 500 }
    )
  }
}

