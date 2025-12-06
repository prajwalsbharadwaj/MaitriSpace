import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { hasPermission } from '@/lib/services/access-control.service'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { isValidEmail } from '@/lib/utils/validation'
import type { ApiResponse } from '@/lib/types'

/**
 * POST /api/schools/invite
 * Invite a school to create an account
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

    if (!user || !hasPermission(user, 'INVITE_SCHOOLS' as any)) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Insufficient permissions',
        },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { email, schoolName, contactName } = body

    // Validate email
    if (!email || !isValidEmail(email)) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Valid email is required',
        },
        { status: 400 }
      )
    }

    if (!schoolName || schoolName.trim().length === 0) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'School name is required',
        },
        { status: 400 }
      )
    }

    // Get organizationId from user
    const organizationId = user.organizationId

    // Check if user with this email already exists in this organization
    const existingUser = await prisma.user.findUnique({
      where: { 
        organizationId_email: {
          organizationId,
          email,
        },
      },
    })

    if (existingUser) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'User with this email already exists',
        },
        { status: 400 }
      )
    }

    // Create invitation notification
    // In a real implementation, you'd send an invitation email with a signup link
    const invitationMessage = `
Hello ${contactName || 'there'},

You have been invited to join ${schoolName} on our platform.

Please sign up using this email address: ${email}

[Invitation link would be here in production]
    `.trim()

    // Note: We can't create a notification for a user that doesn't exist yet
    // In production, you'd store the invitation in a separate table or send email directly
    // For now, we'll just return success

    return NextResponse.json<ApiResponse>({
      success: true,
      message: `Invitation prepared for ${schoolName}. Email: ${email}`,
      data: {
        email,
        schoolName,
        status: 'INVITED',
      },
    })
  } catch (error) {
    console.error('Error inviting school:', error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Failed to invite school',
      },
      { status: 500 }
    )
  }
}

