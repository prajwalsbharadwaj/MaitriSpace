import { prisma } from '../db'
import type { CreateEventInput } from '../types'

/**
 * Validation utilities
 * Simple validation logic for the platform
 */

const MAX_EVENTS_PER_YEAR = 3

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Check if year has reached max events limit
 */
export async function checkEventYearLimit(year: number): Promise<{
  allowed: boolean
  currentCount: number
  maxAllowed: number
}> {
  // Count visible events for the year (simplified - no status field)
  const currentCount = await prisma.event.count({
    where: {
      year,
      visible: true, // Only count visible events
    },
  })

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

