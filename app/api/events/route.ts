import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { requireAuth } from '@/lib/auth-helpers'

/**
 * GET /api/events
 * Get all events (public - visible events only, or all for authenticated users)
 */
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    const searchParams = request.nextUrl.searchParams
    const year = searchParams.get('year')
    const visible = searchParams.get('visible')

    const where: any = {}

    // Public users only see visible events
    if (!session) {
      where.visible = true
    } else {
      // Authenticated users can filter by visible flag
      if (visible !== null) {
        where.visible = visible === 'true'
      }
    }

    // Filter by year if provided
    if (year) {
      const yearNum = parseInt(year)
      if (!isNaN(yearNum)) {
        where.year = yearNum
      }
    }

    const events = await prisma.event.findMany({
      where,
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        _count: {
          select: {
            registrations: true,
            media: true,
          },
        },
      },
      orderBy: {
        date: 'desc',
      },
    })

    return NextResponse.json({
      success: true,
      data: events,
    })
  } catch (error) {
    console.error('Error fetching events:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch events' },
      { status: 500 }
    )
  }
}

/**
 * POST /api/events
 * Create a new event (requires authentication)
 * Validates max 3 events per year
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth()
    
    // Only ADMIN and ORGANIZER can create events
    if (user.role !== 'ADMIN' && user.role !== 'ORGANIZER') {
      return NextResponse.json(
        { success: false, error: 'Insufficient permissions. Only ADMIN and ORGANIZER can create events.' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { title, description, date, visible = true } = body

    // Validation
    if (!title || title.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Event title is required' },
        { status: 400 }
      )
    }

    if (!date) {
      return NextResponse.json(
        { success: false, error: 'Event date is required' },
        { status: 400 }
      )
    }

    const eventDate = new Date(date)
    if (isNaN(eventDate.getTime())) {
      return NextResponse.json(
        { success: false, error: 'Invalid date format' },
        { status: 400 }
      )
    }

    const eventYear = eventDate.getFullYear()

    // Check year limit: max 3 events per year
    // Count events where visible=true OR if creating visible event, count all saved events
    const existingEvents = await prisma.event.findMany({
      where: {
        year: eventYear,
      },
    })

    // If creating a visible event, count all events (visible or not)
    // If creating a non-visible event, only count visible events
    const countToCheck = visible 
      ? existingEvents.length  // Count all events if creating visible
      : existingEvents.filter(e => e.visible).length  // Count only visible if creating non-visible

    if (countToCheck >= 3) {
      return NextResponse.json(
        { 
          success: false, 
          error: `Maximum 3 events allowed per year (${eventYear}). Currently have ${countToCheck} event(s). Please archive or delete an existing event first.` 
        },
        { status: 400 }
      )
    }

    // Create event
    const event = await prisma.event.create({
      data: {
        title: title.trim(),
        description: description?.trim() || null,
        date: eventDate,
        year: eventYear,
        visible: visible === true || visible === 'true',
        createdById: user.id,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json(
      {
        success: true,
        data: event,
        message: 'Event created successfully',
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Error creating event:', error)
    
    if (error.message === 'Unauthorized') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to create event' },
      { status: 500 }
    )
  }
}
