import { getServerSession } from 'next-auth'
import { authOptions } from './auth'
import { UserRole } from '@prisma/client'

/**
 * Get current user session with organization context
 */
export async function getCurrentUser() {
  const session = await getServerSession(authOptions)
  return session?.user || null
}

/**
 * Check if user has specific role
 * Includes OWNER role (highest privilege)
 */
export function hasRole(userRole: UserRole | undefined, requiredRole: UserRole): boolean {
  if (!userRole) return false

  const roleHierarchy: Record<UserRole, number> = {
    OWNER: 6,      // Highest privilege
    ADMIN: 5,
    ORGANIZER: 4,
    EDITOR: 3,
    CONTRIBUTOR: 2,
    MEMBER: 1,
    SCHOOL: 1,
    PUBLIC: 0,
  }

  return roleHierarchy[userRole] >= roleHierarchy[requiredRole]
}

/**
 * Check if user is owner
 */
export function isOwner(userRole: UserRole | undefined): boolean {
  return userRole === 'OWNER'
}

/**
 * Check if user is admin or owner
 */
export function isAdmin(userRole: UserRole | undefined): boolean {
  return userRole === 'ADMIN' || userRole === 'OWNER'
}

/**
 * Check if user is organizer, admin, or owner
 */
export function isOrganizerOrAdmin(userRole: UserRole | undefined): boolean {
  return userRole === 'ADMIN' || userRole === 'ORGANIZER' || userRole === 'OWNER'
}

/**
 * Require authentication - throws error if not authenticated
 * Returns user with organizationId
 */
export async function requireAuth(): Promise<{
  id: string
  email: string
  name: string
  role: UserRole
  organizationId: string
}> {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Unauthorized')
  }
  
  if (!user.organizationId) {
    throw new Error('User missing organization context')
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    organizationId: user.organizationId,
  }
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
 * Require admin or owner - throws error if user is not admin/owner
 */
export async function requireAdmin() {
  const user = await requireAuth()
  if (!isAdmin(user.role)) {
    throw new Error('Forbidden: Admin or Owner access required')
  }
  return user
}

