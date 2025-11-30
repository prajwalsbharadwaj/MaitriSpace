import { prisma } from '../db'

/**
 * Simple Analytics Service
 * Tracks basic metrics: event reach, participant count
 * No heavy BI - just essential stats
 */

/**
 * Get analytics for a specific event
 */
export async function getEventAnalytics(eventId: string) {
  // Get event with counts
  const event = await prisma.event.findUnique({
    where: { id: eventId },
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

  // Get registration counts by status
  const registrationCounts = await prisma.registration.groupBy({
    by: ['status'],
    where: {
      eventId,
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
 * Get analytics for all events in a year
 */
export async function getYearlyAnalytics(year: number) {
  const events = await prisma.event.findMany({
    where: { year },
    include: {
      _count: {
        select: {
          registrations: true,
        },
      },
    },
  })

  const analytics = await Promise.all(
    events.map(event => getEventAnalytics(event.id))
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
 * Get participant count for an event
 */
export async function getParticipantCount(eventId: string) {
  const registrations = await prisma.registration.count({
    where: {
      eventId,
      status: {
        in: ['CONFIRMED', 'ATTENDED'],
      },
    },
  })

  return registrations
}

/**
 * Get event reach (simple calculation)
 */
export async function getEventReach(eventId: string) {
  const analytics = await getEventAnalytics(eventId)
  return analytics.reach
}

