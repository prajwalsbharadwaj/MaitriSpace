import { NextRequest, NextResponse } from 'next/server'
import { withTenantAPI, requireAuth, requireRole } from '@/lib/api-helpers'
import { prisma } from '@/lib/db'
import { canCreateEvent, shouldAutoApproveEvent } from '@/lib/tenant'
import type { ApiResponse } from '@/lib/types'

/**
 * GET /api/events
 * List events for the tenant (public or authenticated)
 */
export async function GET(request: NextRequest) {
  return withTenantAPI(request, async ({ organizationId, tenantContext }) => {
    const searchParams = request.nextUrl.searchParams
    const year = searchParams.get('year')
    const visibleOnly = searchParams.get('visible') !== 'false'

    const where: any = {
      organizationId,
    }

    if (year) {
      where.year = parseInt(year)
    }

    // Public users only see visible events
    // Authenticated users see all events for their tenant
    const auth = await requireAuth(request)
    if (!auth || !requireRole(auth.user.role, ['ADMIN', 'ORGANIZER'])) {
      where.visible = true
      where.status = 'PUBLISHED'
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
            sessions: true,
          },
        },
      },
      orderBy: {
        date: 'desc',
      },
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      data: events,
    })
  })
}

/**
 * POST /api/events
 * Create a new event (requires ADMIN or ORGANIZER role)
 */
export async function POST(request: NextRequest) {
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

    // Check permissions
    if (!requireRole(user.role, ['ADMIN', 'ORGANIZER', 'OWNER'])) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Insufficient permissions',
        },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { title, description, date, location } = body

    // Validate input
    if (!title || !date) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Title and date are required',
        },
        { status: 400 }
      )
    }

    const eventDate = new Date(date)
    const year = eventDate.getFullYear()

    // Check tenant limits
    const limitCheck = await canCreateEvent(organizationId, year)
    if (!limitCheck.allowed) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: limitCheck.reason || 'Event limit reached for this year',
          data: {
            currentCount: limitCheck.currentCount,
            maxAllowed: limitCheck.maxAllowed,
          },
        },
        { status: 400 }
      )
    }

    // Determine status based on tenant config
    const shouldAutoApprove = await shouldAutoApproveEvent(organizationId)
    const status = shouldAutoApprove ? 'PUBLISHED' : 'DRAFT'

    // Create event
    const event = await prisma.event.create({
      data: {
        title,
        description,
        date: eventDate,
        year,
        location,
        organizationId,
        createdById: user.id,
        status,
        visible: shouldAutoApprove,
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

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        data: event,
        message: 'Event created successfully',
      },
      { status: 201 }
    )
  })
}
