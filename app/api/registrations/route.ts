import { NextRequest, NextResponse } from 'next/server'
import { withTenantAPI, requireAuth, requireRole } from '@/lib/api-helpers'
import { prisma } from '@/lib/db'
import type { ApiResponse } from '@/lib/types'

/**
 * POST /api/registrations
 * Register a user to an event (tenant-aware)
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

    const body = await request.json()
    const { userId, eventId } = body

    // Use session user ID if not provided
    const targetUserId = userId || user.id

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

    // Verify target user belongs to same organization
    const targetUser = await prisma.user.findFirst({
      where: {
        id: targetUserId,
        organizationId, // CRITICAL: Tenant isolation
      },
    })

    if (!targetUser) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'User not found or does not belong to your organization',
        },
        { status: 404 }
      )
    }

    // Check if already registered
    const existing = await prisma.registration.findFirst({
      where: {
        userId: targetUserId,
        eventId,
        organizationId, // CRITICAL: Tenant isolation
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

    // Create registration with tenant isolation
    const registration = await prisma.registration.create({
      data: {
        userId: targetUserId,
        eventId,
        organizationId, // CRITICAL: Tenant isolation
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

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        data: registration,
        message: 'Registration created successfully',
      },
      { status: 201 }
    )
  })
}

/**
 * GET /api/registrations
 * Get registrations for the tenant (with optional filters)
 */
export async function GET(request: NextRequest) {
  return withTenantAPI(request, async ({ organizationId }) => {
    // Require authentication
    const auth = await requireAuth(request)
    if (!auth) {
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

    const where: any = {
      organizationId, // CRITICAL: Tenant isolation
    }

    // Regular users can only see their own registrations
    if (auth.user.role !== 'ADMIN' && auth.user.role !== 'ORGANIZER' && auth.user.role !== 'OWNER') {
      where.userId = auth.user.id
    } else {
      // Admins and Organizers can filter
      if (userId) {
        // Verify target user belongs to same organization
        const targetUser = await prisma.user.findFirst({
          where: {
            id: userId,
            organizationId,
          },
        })
        if (targetUser) {
          where.userId = userId
        }
      }
    }

    if (eventId) {
      // Verify event belongs to same organization
      const event = await prisma.event.findFirst({
        where: {
          id: eventId,
          organizationId,
        },
      })
      if (event) {
        where.eventId = eventId
      }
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
  })
}
