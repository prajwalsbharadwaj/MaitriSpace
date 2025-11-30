import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import bcrypt from 'bcryptjs'
import { UserRole } from '@prisma/client'

/**
 * POST /api/auth/signup
 * Create a new user account
 * NOTE: In multi-tenant system, signup requires organizationId
 * Users should sign up through their organization or use /onboard
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, name, role, organizationId } = body

    // Validation
    if (!email || !password || !name) {
      return NextResponse.json(
        { error: 'Email, password, and name are required' },
        { status: 400 }
      )
    }

    // IMPORTANT: organizationId is required in multi-tenant system
    if (!organizationId) {
      return NextResponse.json(
        {
          error: 'Organization context required. Please sign up through your organization or use the onboarding flow at /onboard',
          redirectTo: '/onboard',
        },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Validate password length
    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters' },
        { status: 400 }
      )
    }

    // Verify organization exists and is active
    const organization = await prisma.organization.findUnique({
      where: { id: organizationId },
    })

    if (!organization || !organization.isActive) {
      return NextResponse.json(
        {
          error: 'Invalid or inactive organization',
        },
        { status: 400 }
      )
    }

    // Check if user already exists in this organization
    // Email is unique per organization, so we use compound unique
    const existingUser = await prisma.user.findUnique({
      where: {
        organizationId_email: {
          organizationId,
          email,
        },
      },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists in this organization' },
        { status: 400 }
      )
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10)

    // Validate role (default to CONTRIBUTOR if not provided or invalid)
    // Note: OWNER role cannot be assigned via signup
    const validRoles = ['ADMIN', 'ORGANIZER', 'CONTRIBUTOR', 'SCHOOL']
    const userRole: UserRole = validRoles.includes(role) ? (role as UserRole) : 'CONTRIBUTOR'

    // Create user with organizationId
    const user = await prisma.user.create({
      data: {
        email,
        name,
        passwordHash,
        role: userRole,
        organizationId, // CRITICAL: Tenant scoping
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        organizationId: true,
        createdAt: true,
      },
    })

    return NextResponse.json(
      {
        message: 'User created successfully',
        user,
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Signup error:', error)

    // Handle unique constraint violation
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'User with this email already exists in this organization' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    )
  }
}
