import { NextRequest, NextResponse } from 'next/server'
import { withTenantAPI, requireAuth, requireRole } from '@/lib/api-helpers'
import { prisma } from '@/lib/db'
import type { ApiResponse } from '@/lib/types'

/**
 * GET /api/events/[id]
 * Get a specific event by ID (tenant-aware)
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withTenantAPI(request, async ({ organizationId, user }) => {
    const eventId = params.id

    // Get event - verify tenant ownership
    const event = await prisma.event.findFirst({
      where: {
        id: eventId,
        organizationId, // CRITICAL: Tenant isolation
      },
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
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Event not found or does not belong to your organization',
        },
        { status: 404 }
      )
    }

    // Public users can only see visible, published events
    if (!user && (!event.visible || event.status !== 'PUBLISHED')) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Event not found',
        },
        { status: 404 }
      )
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      data: event,
    })
  })
}

/**
 * PATCH /api/events/[id]
 * Update an event (tenant-aware, requires ADMIN/ORGANIZER/OWNER role)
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

    // Only ADMIN, ORGANIZER, or OWNER can update events
    if (!requireRole(user.role, ['ADMIN', 'ORGANIZER', 'OWNER'])) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Insufficient permissions. Only ADMIN, ORGANIZER, or OWNER can update events.',
        },
        { status: 403 }
      )
    }

    const eventId = params.id
    const body = await request.json()
    const { title, description, date, location, status, visible } = body

    // Check if event exists and belongs to tenant
    const existingEvent = await prisma.event.findFirst({
      where: {
        id: eventId,
        organizationId, // CRITICAL: Tenant isolation
      },
    })

    if (!existingEvent) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Event not found or does not belong to your organization',
        },
        { status: 404 }
      )
    }

    // Prepare update data
    const updateData: any = {}

    if (title !== undefined) {
      if (!title || title.trim().length === 0) {
        return NextResponse.json<ApiResponse>(
          {
            success: false,
            error: 'Event title cannot be empty',
          },
          { status: 400 }
        )
      }
      updateData.title = title.trim()
    }

    if (description !== undefined) {
      updateData.description = description?.trim() || null
    }

    if (location !== undefined) {
      updateData.location = location?.trim() || null
    }

    if (date !== undefined) {
      const eventDate = new Date(date)
      if (isNaN(eventDate.getTime())) {
        return NextResponse.json<ApiResponse>(
          {
            success: false,
            error: 'Invalid date format',
          },
          { status: 400 }
        )
      }
      updateData.date = eventDate
      updateData.year = eventDate.getFullYear()
    }

    if (status !== undefined) {
      const validStatuses = ['DRAFT', 'PUBLISHED', 'CANCELLED']
      if (validStatuses.includes(status)) {
        updateData.status = status
      }
    }

    if (visible !== undefined) {
      updateData.visible = visible === true || visible === 'true'
    }

    // If changing year, check tenant limits
    if (date !== undefined) {
      const newYear = updateData.year || existingEvent.year
      const { canCreateEvent } = await import('@/lib/tenant')
      const limitCheck = await canCreateEvent(organizationId, newYear)
      
      // Count existing events for this year (excluding current event)
      const existingEventsCount = await prisma.event.count({
        where: {
          organizationId,
          year: newYear,
          id: { not: eventId },
          status: { not: 'CANCELLED' },
        },
      })

      if (limitCheck.maxAllowed !== null && existingEventsCount >= limitCheck.maxAllowed) {
        return NextResponse.json<ApiResponse>(
          {
            success: false,
            error: `Maximum ${limitCheck.maxAllowed} events allowed per year (${newYear}). Currently have ${existingEventsCount} other event(s). Please archive or delete an existing event first.`,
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

    return NextResponse.json<ApiResponse>({
      success: true,
      data: updatedEvent,
      message: 'Event updated successfully',
    })
  })
}

/**
 * DELETE /api/events/[id]
 * Delete an event (tenant-aware, requires ADMIN/ORGANIZER/OWNER role)
 */
export async function DELETE(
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

    // Only ADMIN, ORGANIZER, or OWNER can delete events
    if (!requireRole(user.role, ['ADMIN', 'ORGANIZER', 'OWNER'])) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Insufficient permissions. Only ADMIN, ORGANIZER, or OWNER can delete events.',
        },
        { status: 403 }
      )
    }

    const eventId = params.id

    // Check if event exists and belongs to tenant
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

    // Delete event (cascade will handle related records)
    await prisma.event.delete({
      where: { id: eventId },
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      message: 'Event deleted successfully',
    })
  })
}
