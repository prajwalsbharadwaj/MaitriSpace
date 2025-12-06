import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import bcrypt from 'bcryptjs'
import { LicenseTier, UserRole, OrganizationType, SetupTemplate } from '@prisma/client'
import type { ApiResponse } from '@/lib/types'

/**
 * POST /api/organizations/onboard
 * Create a new organization (tenant) with admin user
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      slug,
      email,
      phone,
      website,
      address,
      description,
      orgType,
      selectedTemplate,
      customizations,
      licenseTier,
      consultationRequested,
      consultationType,
      adminEmail,
      adminName,
      adminPassword,
      primaryColor,
      secondaryColor,
      maxEventsPerYear,
      autoApproveMedia,
      autoApproveEvents,
    } = body

    // Validate required fields
    if (!name || !slug || !email || !adminEmail || !adminName || !adminPassword) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Missing required fields',
        },
        { status: 400 }
      )
    }

    // Validate slug format
    if (!/^[a-z0-9-]+$/.test(slug)) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Invalid slug format. Use only lowercase letters, numbers, and hyphens.',
        },
        { status: 400 }
      )
    }

    // Check if slug is already taken
    const existingOrg = await prisma.organization.findUnique({
      where: { slug },
    })

    if (existingOrg) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'This slug is already taken. Please choose another.',
        },
        { status: 400 }
      )
    }

    // Check if admin email is already in use (globally)
    // Note: Email uniqueness is per-tenant, but we check globally for admin accounts
    const existingUser = await prisma.user.findFirst({
      where: { 
        email: adminEmail,
      },
    })

    if (existingUser) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'This email is already registered.',
        },
        { status: 400 }
      )
    }

    // Hash admin password
    const passwordHash = await bcrypt.hash(adminPassword, 10)

    // Create organization and admin user in a transaction
    const result = await prisma.$transaction(async (tx) => {
      // Create organization
      const organization = await tx.organization.create({
        data: {
          slug,
          name,
          email,
          phone: phone || null,
          website: website || null,
          address: address || null,
          description: description || null,
          ...(orgType && { orgType: orgType as OrganizationType }),
          ...(selectedTemplate && { selectedTemplate: selectedTemplate as SetupTemplate }),
          ...(customizations && { customizations }),
          consultationRequested: consultationRequested || false,
          consultationType: consultationType || null,
          licenseTier: (licenseTier as LicenseTier) || LicenseTier.FREE,
          isActive: true,
        },
      })

      // Create tenant config
      await tx.tenantConfig.create({
        data: {
          organizationId: organization.id,
          primaryColor: primaryColor || '#3B82F6',
          secondaryColor: secondaryColor || null,
          maxEventsPerYear: maxEventsPerYear || null,
          autoApproveMedia: autoApproveMedia || false,
          autoApproveEvents: autoApproveEvents || false,
        },
      })
      
      // Generate consultation ticket if requested
      if (consultationRequested && consultationType !== 'NONE') {
        const ticketId = `CONS-${organization.id.slice(0, 8).toUpperCase()}-${Date.now()}`
        // Update organization with ticket ID
        await tx.organization.update({
          where: { id: organization.id },
          data: { consultationTicketId: ticketId },
        })
        // TODO: Send email notification to admin
        // TODO: Create calendar link (placeholder for now)
      }

      // Create admin user
      const adminUser = await tx.user.create({
        data: {
          email: adminEmail,
          name: adminName,
          passwordHash,
          organizationId: organization.id,
          role: UserRole.OWNER, // First user is owner
          isActive: true,
          emailVerified: false,
        },
      })

      return { organization, adminUser }
    })

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        data: {
          organization: {
            id: result.organization.id,
            slug: result.organization.slug,
            name: result.organization.name,
          },
          adminUser: {
            email: result.adminUser.email,
          },
        },
        message: 'Organization created successfully',
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Error creating organization:', error)

    // Handle unique constraint violations
    if (error.code === 'P2002') {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'This slug or email is already in use.',
        },
        { status: 400 }
      )
    }

    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Failed to create organization',
      },
      { status: 500 }
    )
  }
}

