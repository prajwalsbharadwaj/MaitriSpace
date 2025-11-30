/**
 * Multi-Tenant Utilities
 * Handles tenant isolation, validation, and context
 */

import { prisma } from './db'
import type { Organization, TenantConfig } from '@prisma/client'

export interface TenantContext {
  organizationId: string
  organization: Organization
  config: TenantConfig | null
}

/**
 * Get tenant context by organization ID
 */
export async function getTenantContext(organizationId: string): Promise<TenantContext | null> {
  const organization = await prisma.organization.findUnique({
    where: { id: organizationId },
    include: { config: true },
  })

  if (!organization || !organization.isActive) {
    return null
  }

  return {
    organizationId: organization.id,
    organization,
    config: organization.config,
  }
}

/**
 * Get tenant context by slug
 */
export async function getTenantContextBySlug(slug: string): Promise<TenantContext | null> {
  const organization = await prisma.organization.findUnique({
    where: { slug },
    include: { config: true },
  })

  if (!organization || !organization.isActive) {
    return null
  }

  return {
    organizationId: organization.id,
    organization,
    config: organization.config,
  }
}

/**
 * Validate tenant access
 * Checks if user belongs to the organization
 */
export async function validateTenantAccess(
  userId: string,
  organizationId: string
): Promise<boolean> {
  const user = await prisma.user.findFirst({
    where: {
      id: userId,
      organizationId,
      isActive: true,
    },
  })

  return !!user
}

/**
 * Get tenant limits from config or license tier
 */
export async function getTenantLimits(organizationId: string) {
  const org = await prisma.organization.findUnique({
    where: { id: organizationId },
    include: {
      config: true,
      // License tier config would be loaded separately
    },
  })

  if (!org) {
    throw new Error('Organization not found')
  }

  // Get license tier defaults
  const licenseConfig = await prisma.licenseTierConfig.findUnique({
    where: { tier: org.licenseTier },
  })

  // Override with tenant config if present
  const config = org.config

  return {
    maxEventsPerYear: config?.maxEventsPerYear ?? licenseConfig?.maxEventsPerYear ?? null,
    maxSessionsPerEvent: config?.maxSessionsPerEvent ?? 10,
    maxMediaPerEvent: config?.maxMediaPerEvent ?? 50,
    maxStorageGB: licenseConfig?.maxStorageGB ?? 1.0,
    maxUsers: licenseConfig?.maxUsers ?? null,
    maxVisitors: licenseConfig?.maxVisitors ?? null,
  }
}

/**
 * Check if tenant can create event (based on limits)
 */
export async function canCreateEvent(organizationId: string, year: number): Promise<{
  allowed: boolean
  currentCount: number
  maxAllowed: number | null
  reason?: string
}> {
  const limits = await getTenantLimits(organizationId)

  if (limits.maxEventsPerYear === null) {
    return { allowed: true, currentCount: 0, maxAllowed: null }
  }

  const currentCount = await prisma.event.count({
    where: {
      organizationId,
      year,
      status: { not: 'CANCELLED' },
    },
  })

  const allowed = currentCount < limits.maxEventsPerYear

  return {
    allowed,
    currentCount,
    maxAllowed: limits.maxEventsPerYear,
    reason: allowed
      ? undefined
      : `Maximum ${limits.maxEventsPerYear} events per year reached for this organization`,
  }
}

/**
 * Check if media should be auto-approved
 */
export async function shouldAutoApproveMedia(organizationId: string): Promise<boolean> {
  const org = await prisma.organization.findUnique({
    where: { id: organizationId },
    include: { config: true },
  })

  return org?.config?.autoApproveMedia ?? false
}

/**
 * Check if event should be auto-approved
 */
export async function shouldAutoApproveEvent(organizationId: string): Promise<boolean> {
  const org = await prisma.organization.findUnique({
    where: { id: organizationId },
    include: { config: true },
  })

  return org?.config?.autoApproveEvents ?? false
}

