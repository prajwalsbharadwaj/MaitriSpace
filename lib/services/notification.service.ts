// Notification service - simplified (no database model)
// In production, implement with email service or external notification service

import type { CreateNotificationInput } from '../types'

/**
 * Simple Notification Service
 * Handles queuing and processing notifications (email/in-app)
 */

/**
 * Create a notification in the queue
 * Simplified: Just log for now (no database model)
 */
export async function createNotification(input: CreateNotificationInput) {
  // In production, send email or use external service
  console.log('Notification:', input)
  return {
    id: 'simplified',
    userId: input.userId,
    type: input.type,
    subject: input.subject,
    message: input.message,
    status: 'PENDING',
  }
}

/**
 * Get pending notifications
 * Simplified: Returns empty array (no database model)
 */
export async function getPendingNotifications(limit: number = 50) {
  return []
}

/**
 * Mark notification as sent
 * Simplified: No-op (no database model)
 */
export async function markNotificationSent(notificationId: string) {
  return { id: notificationId, status: 'SENT' }
}

/**
 * Mark notification as failed
 * Simplified: No-op (no database model)
 */
export async function markNotificationFailed(notificationId: string, error: string) {
  return { id: notificationId, status: 'FAILED', error }
}

/**
 * Send email notification (placeholder - integrate with email service)
 */
export async function sendEmailNotification(
  email: string,
  subject: string,
  message: string
): Promise<boolean> {
  // TODO: Integrate with email service (Resend, SendGrid, etc.)
  // For now, just log
  console.log(`[EMAIL] To: ${email}, Subject: ${subject}`)
  console.log(`[EMAIL] Message: ${message}`)
  
  // Simulate email sending
  return true
}

/**
 * Process pending notifications
 * This should be called by a cron job or background worker
 */
export async function processNotificationQueue() {
  const pending = await getPendingNotifications(50)
  
  for (const notification of pending) {
    try {
      if (notification.type === NotificationType.EMAIL || notification.type === NotificationType.BOTH) {
        const success = await sendEmailNotification(
          notification.user.email,
          notification.subject || 'Notification',
          notification.message
        )
        
        if (success) {
          await markNotificationSent(notification.id)
        } else {
          await markNotificationFailed(notification.id, 'Email sending failed')
        }
      } else {
        // In-app only notification
        await markNotificationSent(notification.id)
      }
    } catch (error) {
      await markNotificationFailed(
        notification.id,
        error instanceof Error ? error.message : 'Unknown error'
      )
    }
  }
  
  return { processed: pending.length }
}

/**
 * Create notification for multiple users
 * Simplified: Just log (no database model)
 */
export async function createBulkNotifications(
  userIds: string[],
  type: any,
  subject: string | undefined,
  message: string
) {
  console.log('Bulk notifications:', { userIds, type, subject, message })
  return { count: userIds.length }
}

