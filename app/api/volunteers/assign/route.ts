import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { hasPermission } from '@/lib/services/access-control.service'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import type { CreateVolunteerAssignmentInput, ApiResponse } from '@/lib/types'

/**
 * POST /api/volunteers/assign
 * Assign a volunteer to an event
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

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user || !hasPermission(user, 'ASSIGN_VOLUNTEERS' as any)) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Insufficient permissions',
        },
        { status: 403 }
      )
    }

    const body: CreateVolunteerAssignmentInput = await request.json()
    const { volunteerId, eventId, role, notes } = body

    // Validate input
    if (!volunteerId || !eventId || !role) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Volunteer ID, Event ID, and Role are required',
        },
        { status: 400 }
      )
    }

    // Check if volunteer exists
    const volunteer = await prisma.user.findUnique({
      where: { id: volunteerId },
    })

    if (!volunteer) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Volunteer not found',
        },
        { status: 404 }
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

    // Simplified: Just return success (volunteer assignment not in simplified schema)
    // In a full implementation, you'd create a VolunteerAssignment record
    // For now, we'll just verify the volunteer and event exist
    
    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        volunteerId,
        eventId,
        role,
        notes: notes || null,
        volunteer: {
          id: volunteer.id,
          name: volunteer.name,
          email: volunteer.email,
        },
        event: {
          id: event.id,
          title: event.title,
          date: event.date,
        },
      },
      message: 'Volunteer assignment recorded (simplified - no database record)',
    })
  } catch (error) {
    console.error('Error assigning volunteer:', error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Failed to assign volunteer',
      },
      { status: 500 }
    )
  }
}

