import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import type { ApiResponse } from '@/lib/types'

/**
 * GET /api/organizations/[id]
 * Get organization by ID (public info only)
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const organization = await prisma.organization.findUnique({
      where: { id: params.id },
      select: {
        id: true,
        slug: true,
        name: true,
        isActive: true,
        config: {
          select: {
            primaryColor: true,
            secondaryColor: true,
            logoUrl: true,
          },
        },
      },
    })

    if (!organization) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Organization not found',
        },
        { status: 404 }
      )
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        organizationId: organization.id,
        organization: {
          id: organization.id,
          slug: organization.slug,
          name: organization.name,
          isActive: organization.isActive,
        },
        config: organization.config,
      },
    })
  } catch (error) {
    console.error('Error fetching organization:', error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error: 'Failed to fetch organization',
      },
      { status: 500 }
    )
  }
}

