import { NextRequest, NextResponse } from 'next/server'
import { withTenantAPI, requireAuth, requireRole } from '@/lib/api-helpers'
import { prisma } from '@/lib/db'
import type { ApiResponse } from '@/lib/types'

/**
 * GET /api/media
 * Get all media for the tenant (filtered by visibility for public users)
 */
export async function GET(request: NextRequest) {
  return withTenantAPI(request, async ({ organizationId, tenantContext }) => {
    const searchParams = request.nextUrl.searchParams
    const visible = searchParams.get('visible')
    const eventId = searchParams.get('eventId')
    const year = searchParams.get('year')

    const where: any = {
      organizationId, // CRITICAL: Tenant isolation
    }

    // Public users only see visible media
    const auth = await requireAuth(request)
    if (!auth || !requireRole(auth.user.role, ['ADMIN', 'ORGANIZER', 'OWNER'])) {
      where.visible = true
    } else {
      // Authenticated users can filter by visibility
      if (visible !== null) {
        where.visible = visible === 'true'
      }
    }

    // Filter by event (must belong to same tenant)
    if (eventId) {
      // Verify event belongs to tenant
      const event = await prisma.event.findFirst({
        where: {
          id: eventId,
          organizationId,
        },
      })
      if (event) {
        where.eventId = eventId
      } else {
        // Event doesn't belong to tenant, return empty
        return NextResponse.json<ApiResponse>({
          success: true,
          data: [],
        })
      }
    }

    // Filter by year (through event, tenant-scoped)
    if (year) {
      const yearNum = parseInt(year)
      if (!isNaN(yearNum)) {
        where.event = {
          year: yearNum,
          organizationId, // Ensure event belongs to tenant
        }
      }
    }

    const media = await prisma.media.findMany({
      where,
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
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json<ApiResponse>({
      success: true,
      data: media,
    })
  })
}
