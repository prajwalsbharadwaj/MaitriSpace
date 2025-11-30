import { NextRequest, NextResponse } from 'next/server'
import { withTenantAPI, requireAuth, requireRole } from '@/lib/api-helpers'
import { prisma } from '@/lib/db'
import { shouldAutoApproveMedia } from '@/lib/tenant'
import type { ApiResponse } from '@/lib/types'

/**
 * POST /api/media/upload
 * Upload media file to Cloudinary and save to database
 * Requires authentication and tenant context
 */
export async function POST(request: NextRequest) {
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

    try {
      const formData = await request.formData()
      const file = formData.get('file') as File
      const caption = formData.get('caption') as string | null
      const eventId = formData.get('eventId') as string | null

      if (!file) {
        return NextResponse.json<ApiResponse>(
          {
            success: false,
            error: 'No file provided',
          },
          { status: 400 }
        )
      }

      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
      if (!validTypes.includes(file.type)) {
        return NextResponse.json<ApiResponse>(
          {
            success: false,
            error: 'Invalid file type. Only images (JPEG, PNG, GIF, WebP) are allowed.',
          },
          { status: 400 }
        )
      }

      // Validate file size (max 10MB)
      const maxSize = 10 * 1024 * 1024 // 10MB
      if (file.size > maxSize) {
        return NextResponse.json<ApiResponse>(
          {
            success: false,
            error: 'File size exceeds 10MB limit',
          },
          { status: 400 }
        )
      }

      // If eventId provided, verify event exists and belongs to tenant
      if (eventId) {
        const event = await prisma.event.findFirst({
          where: {
            id: eventId,
            organizationId, // CRITICAL: Verify tenant ownership
          },
        })

        if (!event) {
          return NextResponse.json<ApiResponse>(
            {
              success: false,
              error: 'Event not found or does not belong to your organization',
            },
            { status: 404 }
          )
        }
      }

      let mediaUrl: string

      // Check if Cloudinary is configured
      const cloudinaryCloudName = process.env.CLOUDINARY_CLOUD_NAME
      const cloudinaryApiKey = process.env.CLOUDINARY_API_KEY
      const cloudinaryApiSecret = process.env.CLOUDINARY_API_SECRET

      if (cloudinaryCloudName && cloudinaryApiKey && cloudinaryApiSecret) {
        // Upload to Cloudinary
        const cloudinary = require('cloudinary').v2

        cloudinary.config({
          cloud_name: cloudinaryCloudName,
          api_key: cloudinaryApiKey,
          api_secret: cloudinaryApiSecret,
        })

        // Convert file to buffer
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        // Get organization slug for folder
        const org = await prisma.organization.findUnique({
          where: { id: organizationId },
          select: { slug: true },
        })

        // Upload to Cloudinary with tenant-specific folder
        const uploadResult = await new Promise((resolve, reject) => {
          cloudinary.uploader.upload_stream(
            {
              folder: `${org?.slug || organizationId}/media`, // Tenant-specific folder
              resource_type: 'image',
              transformation: [
                { quality: 'auto', fetch_format: 'auto' }
              ]
            },
            (error: any, result: any) => {
              if (error) reject(error)
              else resolve(result)
            }
          ).end(buffer)
        }) as any

        mediaUrl = uploadResult.secure_url
      } else {
        // Cloudinary not configured - return error
        return NextResponse.json<ApiResponse>(
          {
            success: false,
            error: 'Cloudinary not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in environment variables.',
          },
          { status: 500 }
        )
      }

      // Check if media should be auto-approved
      const autoApprove = await shouldAutoApproveMedia(organizationId)

      // Save to database with tenant isolation
      const media = await prisma.media.create({
        data: {
          url: mediaUrl,
          caption: caption?.trim() || null,
          type: 'IMAGE',
          organizationId, // CRITICAL: Tenant isolation
          eventId: eventId || null,
          visible: autoApprove, // Auto-approve if configured
          uploadedById: user.id,
          fileSize: file.size,
          mimeType: file.type,
        },
        include: {
          uploadedBy: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          event: eventId
            ? {
                select: {
                  id: true,
                  title: true,
                  date: true,
                },
              }
            : undefined,
        },
      })

      return NextResponse.json<ApiResponse>(
        {
          success: true,
          data: media,
          message: autoApprove
            ? 'Media uploaded successfully and is now visible.'
            : 'Media uploaded successfully. It will be visible after admin approval.',
        },
        { status: 201 }
      )
    } catch (error: any) {
      console.error('Error uploading media:', error)

      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: error.message || 'Failed to upload media',
        },
        { status: 500 }
      )
    }
  })
}
