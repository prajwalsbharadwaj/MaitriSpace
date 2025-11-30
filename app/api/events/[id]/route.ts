import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { requireAuth, isOrganizerOrAdmin } from '@/lib/auth-helpers'

/**
 * GET /api/events/[id]
 * Get a specific event by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    const eventId = params.id

    const event = await prisma.event.findUnique({
      where: { id: eventId },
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
    })

    if (!event) {
      return NextResponse.json(
        { success: false, error: 'Event not found' },
        { status: 404 }
      )
    }

    // Public users can only see visible events
    if (!session && !event.visible) {
      return NextResponse.json(
        { success: false, error: 'Event not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: event,
    })
  } catch (error) {
    console.error('Error fetching event:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch event' },
      { status: 500 }
    )
  }
}

/**
 * PATCH /api/events/[id]
 * Update an event (requires authentication and appropriate role)
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth()
    
    // Only ADMIN and ORGANIZER can update events
    if (!isOrganizerOrAdmin(user.role)) {
      return NextResponse.json(
        { success: false, error: 'Insufficient permissions. Only ADMIN and ORGANIZER can update events.' },
        { status: 403 }
      )
    }

    const eventId = params.id
    const body = await request.json()
    const { title, description, date, visible } = body

    // Check if event exists
    const existingEvent = await prisma.event.findUnique({
      where: { id: eventId },
    })

    if (!existingEvent) {
      return NextResponse.json(
        { success: false, error: 'Event not found' },
        { status: 404 }
      )
    }

    // Prepare update data
    const updateData: any = {}

    if (title !== undefined) {
      if (!title || title.trim().length === 0) {
        return NextResponse.json(
          { success: false, error: 'Event title cannot be empty' },
          { status: 400 }
        )
      }
      updateData.title = title.trim()
    }

    if (description !== undefined) {
      updateData.description = description?.trim() || null
    }

    if (date !== undefined) {
      const eventDate = new Date(date)
      if (isNaN(eventDate.getTime())) {
        return NextResponse.json(
          { success: false, error: 'Invalid date format' },
          { status: 400 }
        )
      }
      updateData.date = eventDate
      updateData.year = eventDate.getFullYear()
    }

    if (visible !== undefined) {
      updateData.visible = visible === true || visible === 'true'
    }

    // If changing visibility or year, check year limit
    if (date !== undefined || visible !== undefined) {
      const newYear = updateData.year || existingEvent.year
      const newVisible = updateData.visible !== undefined ? updateData.visible : existingEvent.visible

      const existingEvents = await prisma.event.findMany({
        where: {
          year: newYear,
          id: { not: eventId }, // Exclude current event
        },
      })

      // Count events based on visibility logic
      const countToCheck = newVisible
        ? existingEvents.length  // Count all events if making visible
        : existingEvents.filter(e => e.visible).length  // Count only visible if making non-visible

      if (countToCheck >= 3) {
        return NextResponse.json(
          { 
            success: false, 
            error: `Maximum 3 events allowed per year (${newYear}). Currently have ${countToCheck} other event(s). Please archive or delete an existing event first.` 
          },
          { status: 400 }
        )
      }
    }

    // Update event
    const updatedEvent = await prisma.event.update({
      where: { id: eventId },
      data: updateData,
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

    return NextResponse.json({
      success: true,
      data: updatedEvent,
      message: 'Event updated successfully',
    })
  } catch (error: any) {
    console.error('Error updating event:', error)
    
    if (error.message === 'Unauthorized') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to update event' },
      { status: 500 }
    )
  }
}

/**
 * DELETE /api/events/[id]
 * Delete an event (requires authentication and appropriate role)
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth()
    
    // Only ADMIN and ORGANIZER can delete events
    if (!isOrganizerOrAdmin(user.role)) {
      return NextResponse.json(
        { success: false, error: 'Insufficient permissions. Only ADMIN and ORGANIZER can delete events.' },
        { status: 403 }
      )
    }

    const eventId = params.id

    // Check if event exists
    const event = await prisma.event.findUnique({
      where: { id: eventId },
    })

    if (!event) {
      return NextResponse.json(
        { success: false, error: 'Event not found' },
        { status: 404 }
      )
    }

    // Delete event (cascade will handle related records)
    await prisma.event.delete({
      where: { id: eventId },
    })

    return NextResponse.json({
      success: true,
      message: 'Event deleted successfully',
    })
  } catch (error: any) {
    console.error('Error deleting event:', error)
    
    if (error.message === 'Unauthorized') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to delete event' },
      { status: 500 }
    )
  }
}
