import { prisma } from '../db'

/**
 * Simple Analytics Service
 * Tracks basic metrics: event reach, participant count
 * No heavy BI - just essential stats
 */

/**
 * Get analytics for a specific event (tenant-aware)
 */
export async function getEventAnalytics(eventId: string, organizationId: string) {
  // Get event with counts - verify tenant ownership
  const event = await prisma.event.findFirst({
    where: {
      id: eventId,
      organizationId, // CRITICAL: Tenant isolation
    },
    include: {
      _count: {
        select: {
          registrations: true,
        },
      },
    },
  })

  if (!event) {
    throw new Error('Event not found')
  }

  // Get registration counts by status (tenant-scoped)
  const registrationCounts = await prisma.registration.groupBy({
    by: ['status'],
    where: {
      eventId,
      organizationId, // CRITICAL: Tenant isolation
    },
    _count: true,
  })

  const totalRegistrations = registrationCounts.reduce((sum, r) => sum + r._count, 0)
  const confirmedRegistrations =
    registrationCounts.find(r => r.status === 'CONFIRMED')?._count || 0
  const attendedCount =
    registrationCounts.find(r => r.status === 'ATTENDED')?._count || 0

  // Simple analytics object (no separate table needed)
  return {
    eventId,
    event,
    totalRegistrations,
    confirmedRegistrations,
    attendedCount,
    volunteerCount: 0, // Not in simplified schema
    reach: totalRegistrations * 2, // Simple calculation
  }
}

/**
 * Get analytics for all events in a year (tenant-aware)
 */
export async function getYearlyAnalytics(year: number, organizationId: string) {
  const events = await prisma.event.findMany({
    where: {
      year,
      organizationId, // CRITICAL: Tenant isolation
    },
    include: {
      _count: {
        select: {
          registrations: true,
        },
      },
    },
  })

  const analytics = await Promise.all(
    events.map(event => getEventAnalytics(event.id, organizationId))
  )

  const totals = {
    totalEvents: events.length,
    totalRegistrations: analytics.reduce((sum, a) => sum + a.totalRegistrations, 0),
    totalConfirmed: analytics.reduce((sum, a) => sum + a.confirmedRegistrations, 0),
    totalAttended: analytics.reduce((sum, a) => sum + a.attendedCount, 0),
    totalVolunteers: 0, // Not in simplified schema
    totalReach: analytics.reduce((sum, a) => sum + a.reach, 0),
  }

  return {
    year,
    events: analytics,
    totals,
  }
}

/**
 * Get participant count for an event (tenant-aware)
 */
export async function getParticipantCount(eventId: string, organizationId: string) {
  const registrations = await prisma.registration.count({
    where: {
      eventId,
      organizationId, // CRITICAL: Tenant isolation
      status: {
        in: ['CONFIRMED', 'ATTENDED'],
      },
    },
  })

  return registrations
}

/**
 * Get event reach (simple calculation) (tenant-aware)
 */
export async function getEventReach(eventId: string, organizationId: string) {
  const analytics = await getEventAnalytics(eventId, organizationId)
  return analytics.reach
}

