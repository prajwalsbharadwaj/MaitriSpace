import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

/**
 * GET /api/media
 * Get all media (filtered by visibility for public users)
 */
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    const searchParams = request.nextUrl.searchParams
    const visible = searchParams.get('visible')
    const eventId = searchParams.get('eventId')
    const year = searchParams.get('year')

    const where: any = {}

    // Public users only see visible media
    if (!session) {
      where.visible = true
    } else {
      // Authenticated users can filter by visibility
      if (visible !== null) {
        where.visible = visible === 'true'
      }
    }

    // Filter by event
    if (eventId) {
      where.eventId = eventId
    }

    // Filter by year (through event)
    if (year) {
      const yearNum = parseInt(year)
      if (!isNaN(yearNum)) {
        where.event = {
          year: yearNum,
        }
      }
    }

    const media = await prisma.media.findMany({
      where,
      include: {
        uploadedBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        event: {
          select: {
            id: true,
            title: true,
            date: true,
            year: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({
      success: true,
      data: media,
    })
  } catch (error) {
    console.error('Error fetching media:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch media' },
      { status: 500 }
    )
  }
}

