/**
 * License Enforcement Middleware
 * Enforces storage, views, and feature limits based on license tier
 */

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getTenantLimits } from '@/lib/tenant'

export interface LicenseCheckResult {
  allowed: boolean
  reason?: string
  currentUsage?: {
    storageGB: number
    monthlyViews: number
    events: number
    volunteers: number
  }
  limits?: {
    maxStorageGB: number
    maxVisitors: number | null
    maxEventsPerYear: number | null
    maxUsers: number | null
  }
}

/**
 * Check if tenant can perform action based on license limits
 */
export async function checkLicenseLimits(
  organizationId: string,
  action: 'upload_media' | 'create_event' | 'add_volunteer' | 'view_page'
): Promise<LicenseCheckResult> {
  try {
    const org = await prisma.organization.findUnique({
      where: { id: organizationId },
      include: {
        config: true,
        _count: {
          select: {
            events: true,
            media: true,
            users: true,
          },
        },
      },
    })

    if (!org || !org.isActive) {
      return {
        allowed: false,
        reason: 'Organization not found or inactive',
      }
    }

    const limits = await getTenantLimits(organizationId)
    const licenseConfig = await prisma.licenseTierConfig.findUnique({
      where: { tier: org.licenseTier },
    })

    // Calculate current usage
    const currentUsage = {
      storageGB: 0, // TODO: Calculate from media sizes
      monthlyViews: 0, // TODO: Track from analytics
      events: org._count.events,
      volunteers: 0, // TODO: Count volunteers
    }

    // Check limits based on action
    switch (action) {
      case 'create_event':
        if (limits.maxEventsPerYear !== null) {
          const yearEvents = await prisma.event.count({
            where: {
              organizationId,
              year: new Date().getFullYear(),
              status: { not: 'CANCELLED' },
            },
          })
          if (yearEvents >= limits.maxEventsPerYear) {
            return {
              allowed: false,
              reason: `Maximum ${limits.maxEventsPerYear} events per year reached. Upgrade your plan to create more events.`,
              currentUsage: { ...currentUsage, events: yearEvents },
              limits,
            }
          }
        }
        break

      case 'upload_media':
        if (limits.maxStorageGB !== null) {
          // TODO: Check actual storage usage
          if (currentUsage.storageGB >= limits.maxStorageGB) {
            return {
              allowed: false,
              reason: `Storage limit of ${limits.maxStorageGB}GB reached. Upgrade your plan for more storage.`,
              currentUsage,
              limits,
            }
          }
        }
        break

      case 'add_volunteer':
        if (limits.maxUsers !== null) {
          if (org._count.users >= limits.maxUsers) {
            return {
              allowed: false,
              reason: `User limit of ${limits.maxUsers} reached. Upgrade your plan to add more users.`,
              currentUsage: { ...currentUsage, volunteers: org._count.users },
              limits,
            }
          }
        }
        break

      case 'view_page':
        if (licenseConfig?.maxVisitors !== null) {
          // TODO: Check monthly visitor count from analytics
          // For now, allow all views
        }
        break
    }

    return {
      allowed: true,
      currentUsage,
      limits,
    }
  } catch (error) {
    console.error('License check error:', error)
    return {
      allowed: false,
      reason: 'Error checking license limits',
    }
  }
}

/**
 * Middleware to enforce license limits on API routes
 */
export async function enforceLicenseLimits(
  request: NextRequest,
  organizationId: string,
  action: 'upload_media' | 'create_event' | 'add_volunteer'
): Promise<NextResponse | null> {
  const check = await checkLicenseLimits(organizationId, action)

  if (!check.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: check.reason,
        limits: check.limits,
        currentUsage: check.currentUsage,
      },
      { status: 403 }
    )
  }

  return null // Allow request to proceed
}


