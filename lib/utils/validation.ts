import { prisma } from '../db'
import type { CreateEventInput } from '../types'
import { canCreateEvent } from '../tenant'

/**
 * Validation utilities
 * Tenant-aware validation logic for the platform
 */

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Check if year has reached max events limit (tenant-aware)
 * @deprecated Use canCreateEvent from lib/tenant.ts instead
 * This function is kept for backward compatibility but should use tenant config
 */
export async function checkEventYearLimit(
  year: number,
  organizationId?: string
): Promise<{
  allowed: boolean
  currentCount: number
  maxAllowed: number | null
}> {
  // If organizationId is provided, use tenant-aware check
  if (organizationId) {
    const limitCheck = await canCreateEvent(organizationId, year)
    return {
      allowed: limitCheck.allowed,
      currentCount: limitCheck.currentCount,
      maxAllowed: limitCheck.maxAllowed,
    }
  }

  // Fallback: Count all events for the year (not tenant-aware - deprecated)
  const currentCount = await prisma.event.count({
    where: {
      year,
      status: { not: 'CANCELLED' },
    },
  })

  // Default limit if no tenant context
  const MAX_EVENTS_PER_YEAR = 3

  return {
    allowed: currentCount < MAX_EVENTS_PER_YEAR,
    currentCount,
    maxAllowed: MAX_EVENTS_PER_YEAR,
  }
}

/**
 * Validate event creation input
 */
export function validateEventInput(input: CreateEventInput): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  if (!input.title || input.title.trim().length === 0) {
    errors.push('Event title is required')
  }

  if (input.title && input.title.length > 200) {
    errors.push('Event title must be less than 200 characters')
  }

  if (!input.date) {
    errors.push('Event date is required')
  }

  if (input.date && input.date < new Date()) {
    // Allow past dates for historical events, but warn
    // Remove this check if you want to allow past events
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * Validate registration input (simplified - no sessions)
 */
export function validateRegistrationInput(userId: string, eventId: string): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  if (!userId || userId.trim().length === 0) {
    errors.push('User ID is required')
  }

  if (!eventId || eventId.trim().length === 0) {
    errors.push('Event ID is required')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

