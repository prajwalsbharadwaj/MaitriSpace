import { NextRequest, NextResponse } from 'next/server'
import { withTenantAPI, requireAuth, requireRole } from '@/lib/api-helpers'
import { prisma } from '@/lib/db'
import type { ApiResponse } from '@/lib/types'

/**
 * PATCH /api/media/[id]/toggle
 * Toggle media visibility (Admin/Organizer/Owner only, tenant-aware)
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

    // Check permissions - ADMIN, ORGANIZER, or OWNER can toggle media
    if (!requireRole(user.role, ['ADMIN', 'ORGANIZER', 'OWNER'])) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Insufficient permissions',
        },
        { status: 403 }
      )
    }

    const mediaId = params.id

    // Get current media - verify tenant ownership
    const media = await prisma.media.findFirst({
      where: {
        id: mediaId,
        organizationId, // CRITICAL: Tenant isolation
      },
    })

    if (!media) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: 'Media not found or does not belong to your organization',
        },
        { status: 404 }
      )
    }

    // Toggle visibility
    const updatedMedia = await prisma.media.update({
      where: { id: mediaId },
      data: {
        visible: !media.visible,
      },
      include: {
        uploadedBy: {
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
            year: true,
          },
        },
      },
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      data: updatedMedia,
      message: `Media ${updatedMedia.visible ? 'made visible' : 'hidden'}`,
    })
  })
}

