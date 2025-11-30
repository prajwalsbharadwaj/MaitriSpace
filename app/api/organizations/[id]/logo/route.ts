import { NextRequest, NextResponse } from 'next/server'
import { withTenantAPI, requireAuth, requireRole } from '@/lib/api-helpers'
import { prisma } from '@/lib/db'
import type { ApiResponse } from '@/lib/types'

/**
 * POST /api/organizations/[id]/logo
 * Upload tenant logo (tenant-aware)
 * Accepts base64 image or URL
 */
export async function POST(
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

    // Verify organization ID matches
    if (params.id !== organizationId) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Access denied',
        },
        { status: 403 }
      )
    }

    // Only ADMIN or OWNER can upload logo
    if (!requireRole(user.role, ['ADMIN', 'OWNER'])) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Insufficient permissions',
        },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { logoUrl } = body

    if (!logoUrl) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Logo URL is required',
        },
        { status: 400 }
      )
    }

    // Update tenant config with logo URL
    const updatedConfig = await prisma.tenantConfig.update({
      where: { organizationId },
      data: { logoUrl },
      include: {
        organization: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        logoUrl: updatedConfig.logoUrl,
      },
      message: 'Logo updated successfully',
    })
  })
}

