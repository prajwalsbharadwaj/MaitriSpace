import { NextRequest, NextResponse } from 'next/server'
import { processNotificationQueue } from '@/lib/services/notification.service'
import type { ApiResponse } from '@/lib/types'

/**
 * POST /api/notifications/process
 * Process pending notifications queue
 * This should be called by a cron job (Vercel Cron or external service)
 */
export async function POST(request: NextRequest) {
  try {
    // Optional: Add authentication for cron endpoint
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET

    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Unauthorized',
        },
        { status: 401 }
      )
    }

    const result = await processNotificationQueue()

    return NextResponse.json<ApiResponse>({
      success: true,
      data: result,
      message: `Processed ${result.processed} notifications`,
    })
  } catch (error) {
    console.error('Error processing notifications:', error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Failed to process notifications',
      },
      { status: 500 }
    )
  }
}

