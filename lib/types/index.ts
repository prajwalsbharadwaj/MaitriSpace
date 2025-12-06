// TypeScript types for the platform

import { UserRole } from '@prisma/client'

// Notification types (not in Prisma schema yet)
export enum NotificationType {
  EMAIL = 'EMAIL',
  IN_APP = 'IN_APP',
  BOTH = 'BOTH',
}

export enum NotificationStatus {
  PENDING = 'PENDING',
  SENT = 'SENT',
  FAILED = 'FAILED',
}

// ============================================
// USER TYPES
// ============================================

export type UserRoleType = UserRole

export interface UserWithRelations {
  id: string
  email: string
  name: string
  role: UserRoleType
  emailVerified: Date | null
  image: string | null
  createdAt: Date
  updatedAt: Date
}

// ============================================
// EVENT TYPES
// ============================================

export interface CreateEventInput {
  title: string
  description?: string
  date: Date
  location?: string
  status?: string
  visible?: boolean
}

export interface UpdateEventInput extends Partial<CreateEventInput> {
  id: string
}

export interface EventWithDetails {
  id: string
  title: string
  description: string | null
  date: Date
  year: number
  location: string | null
  status: string
  visible: boolean
  createdAt: Date
  updatedAt: Date
  createdBy: {
    id: string
    name: string
    email: string
  }
  sessions: Array<{
    id: string
    title: string
    startTime: Date
    endTime: Date
    capacity: number | null
  }>
  _count: {
    registrations: number
    volunteers: number
  }
}

// ============================================
// REGISTRATION TYPES
// ============================================

export interface CreateRegistrationInput {
  userId: string
  sessionId: string
  notes?: string
}

export interface RegistrationWithDetails {
  id: string
  status: string
  notes: string | null
  createdAt: Date
  user: {
    id: string
    name: string
    email: string
  }
  session: {
    id: string
    title: string
    startTime: Date
    endTime: Date
    event: {
      id: string
      title: string
      date: Date
    }
  }
}

// ============================================
// VOLUNTEER TYPES
// ============================================

export interface CreateVolunteerAssignmentInput {
  volunteerId: string
  eventId: string
  role: string
  notes?: string
}

// ============================================
// SCHOOL TYPES
// ============================================

export interface CreateSchoolAccountInput {
  userId: string
  schoolName: string
  address?: string
  contactEmail?: string
  contactPhone?: string
  website?: string
}

// ============================================
// NOTIFICATION TYPES
// ============================================

export type NotificationTypeEnum = NotificationType
export type NotificationStatusEnum = NotificationStatus

export interface CreateNotificationInput {
  userId: string
  type: NotificationTypeEnum
  subject?: string
  message: string
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// ============================================
// VALIDATION TYPES
// ============================================

export interface EventYearLimit {
  year: number
  count: number
  maxAllowed: number
}

