import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import type { ApiResponse } from '@/lib/types'

/**
 * POST /api/registrations
 * Register a user to an event session
 */
export async function POST(request: NextRequest) {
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

    const body = await request.json()
    const { userId, eventId } = body

    // Use session user ID if not provided
    const targetUserId = userId || session.user.id

    // Validate input
    if (!targetUserId || !eventId) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'User ID and Event ID are required',
        },
        { status: 400 }
      )
    }

    // Check if event exists
    const event = await prisma.event.findUnique({
      where: { id: eventId },
    })

    if (!event) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Event not found',
        },
        { status: 404 }
      )
    }

    // Check if already registered
    const existing = await prisma.registration.findFirst({
      where: {
        userId: targetUserId,
        eventId,
      },
    })

    if (existing) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Already registered for this event',
        },
        { status: 400 }
      )
    }

    // Create registration
    const registration = await prisma.registration.create({
      data: {
        userId: targetUserId,
        eventId,
        status: 'PENDING',
      },
      include: {
        user: {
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
          },
        },
      },
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      data: registration,
      message: 'Registration created successfully',
    })
  } catch (error) {
    console.error('Error creating registration:', error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Failed to create registration',
      },
      { status: 500 }
    )
  }
}

/**
 * GET /api/registrations
 * Get registrations (with optional filters)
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

    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('userId')
    const eventId = searchParams.get('eventId')
    const status = searchParams.get('status')

    const where: any = {}

    // Regular users can only see their own registrations
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (user?.role !== 'ADMIN' && user?.role !== 'ORGANIZER') {
      where.userId = session.user.id
    } else {
      // Admins and Organizers can filter
      if (userId) {
        where.userId = userId
      }
    }

    if (eventId) {
      where.eventId = eventId
    }

    if (status) {
      where.status = status
    }

    const registrations = await prisma.registration.findMany({
      where,
      include: {
        user: {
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
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      data: registrations,
    })
  } catch (error) {
    console.error('Error fetching registrations:', error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Failed to fetch registrations',
      },
      { status: 500 }
    )
  }
}

