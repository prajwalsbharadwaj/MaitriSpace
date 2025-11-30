import { getServerSession } from 'next-auth'
import { authOptions } from './auth'
import { UserRole } from '@prisma/client'

/**
 * Get current user session
 */
export async function getCurrentUser() {
  const session = await getServerSession(authOptions)
  return session?.user || null
}

/**
 * Check if user has specific role
 */
export function hasRole(userRole: UserRole | undefined, requiredRole: UserRole): boolean {
  if (!userRole) return false

  const roleHierarchy: Record<UserRole, number> = {
    ADMIN: 4,
    ORGANIZER: 3,
    CONTRIBUTOR: 2,
    SCHOOL: 1,
  }

  return roleHierarchy[userRole] >= roleHierarchy[requiredRole]
}

/**
 * Check if user is admin
 */
export function isAdmin(userRole: UserRole | undefined): boolean {
  return userRole === 'ADMIN'
}

/**
 * Check if user is organizer or admin
 */
export function isOrganizerOrAdmin(userRole: UserRole | undefined): boolean {
  return userRole === 'ADMIN' || userRole === 'ORGANIZER'
}

/**
 * Require authentication - throws error if not authenticated
 */
export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Unauthorized')
  }
  return user
}

/**
 * Require specific role - throws error if user doesn't have role
 */
export async function requireRole(role: UserRole) {
  const user = await requireAuth()
  if (!hasRole(user.role, role)) {
    throw new Error(`Forbidden: ${role} access required`)
  }
  return user
}

/**
 * Require admin - throws error if user is not admin
 */
export async function requireAdmin() {
  return requireRole('ADMIN')
}

