import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { requireAuth } from '@/lib/auth-helpers'

/**
 * POST /api/media/upload
 * Upload media file to Cloudinary and save to database
 * Requires authentication
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth()

    const formData = await request.formData()
    const file = formData.get('file') as File
    const caption = formData.get('caption') as string | null
    const eventId = formData.get('eventId') as string | null

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      )
    }

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    if (!validTypes.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: 'Invalid file type. Only images (JPEG, PNG, GIF, WebP) are allowed.' },
        { status: 400 }
      )
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024 // 10MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { success: false, error: 'File size exceeds 10MB limit' },
        { status: 400 }
      )
    }

    // If eventId provided, verify event exists
    if (eventId) {
      const event = await prisma.event.findUnique({
        where: { id: eventId },
      })

      if (!event) {
        return NextResponse.json(
          { success: false, error: 'Event not found' },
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

      // Upload to Cloudinary
      const uploadResult = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          {
            folder: 'vgvt/media',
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
      // Fallback: Store external URL or placeholder
      // In production, you should always use Cloudinary
      // For now, we'll create a data URL or use a placeholder
      const bytes = await file.arrayBuffer()
      const buffer = Buffer.from(bytes)
      const base64 = buffer.toString('base64')
      const dataUrl = `data:${file.type};base64,${base64}`
      
      // For large files, data URLs aren't practical
      // Return error suggesting Cloudinary setup
      return NextResponse.json(
        { 
          success: false, 
          error: 'Cloudinary not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in environment variables.' 
        },
        { status: 500 }
      )
    }

    // Save to database with visible=false by default
    const media = await prisma.media.create({
      data: {
        url: mediaUrl,
        caption: caption?.trim() || null,
        visible: false, // Default to hidden
        eventId: eventId || null,
        uploadedById: user.id,
      },
      include: {
        uploadedBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        event: eventId ? {
          select: {
            id: true,
            title: true,
            date: true,
          },
        } : undefined,
      },
    })

    return NextResponse.json(
      {
        success: true,
        data: media,
        message: 'Media uploaded successfully. It will be visible after admin approval.',
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Error uploading media:', error)
    
    if (error.message === 'Unauthorized') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    return NextResponse.json(
      { success: false, error: error.message || 'Failed to upload media' },
      { status: 500 }
    )
  }
}

