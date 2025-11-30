import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { requireAdmin } from '@/lib/auth-helpers'

/**
 * PATCH /api/media/[id]/toggle
 * Toggle media visibility (Admin only)
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdmin()

    const mediaId = params.id

    // Get current media
    const media = await prisma.media.findUnique({
      where: { id: mediaId },
    })

    if (!media) {
      return NextResponse.json(
        { success: false, error: 'Media not found' },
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

    return NextResponse.json({
      success: true,
      data: updatedMedia,
      message: `Media ${updatedMedia.visible ? 'made visible' : 'hidden'}`,
    })
  } catch (error: any) {
    console.error('Error toggling media visibility:', error)
    
    if (error.message === 'Unauthorized' || error.message.includes('Forbidden')) {
      return NextResponse.json(
        { success: false, error: 'Admin access required' },
        { status: 403 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to update media' },
      { status: 500 }
    )
  }
}

