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
      data: organization,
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

