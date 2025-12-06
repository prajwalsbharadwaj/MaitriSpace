import { UserRole, User } from '@prisma/client'

/**
 * Simple Role-Based Access Control Service
 * Minimal permissions system for the platform
 */

export enum Permission {
  // Event Management
  CREATE_EVENT = 'CREATE_EVENT',
  UPDATE_EVENT = 'UPDATE_EVENT',
  DELETE_EVENT = 'DELETE_EVENT',
  VIEW_ALL_EVENTS = 'VIEW_ALL_EVENTS',
  
  // Registration Management
  MANAGE_REGISTRATIONS = 'MANAGE_REGISTRATIONS',
  VIEW_REGISTRATIONS = 'VIEW_REGISTRATIONS',
  
  // Volunteer Management
  ASSIGN_VOLUNTEERS = 'ASSIGN_VOLUNTEERS',
  VIEW_VOLUNTEERS = 'VIEW_VOLUNTEERS',
  
  // School Management
  INVITE_SCHOOLS = 'INVITE_SCHOOLS',
  MANAGE_SCHOOLS = 'MANAGE_SCHOOLS',
  
  // User Management
  MANAGE_USERS = 'MANAGE_USERS',
  VIEW_ANALYTICS = 'VIEW_ANALYTICS',
  
  // Committee Management
  MANAGE_COMMITTEE = 'MANAGE_COMMITTEE',
}

// Role to Permissions mapping
const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  [UserRole.OWNER]: [
    Permission.CREATE_EVENT,
    Permission.UPDATE_EVENT,
    Permission.DELETE_EVENT,
    Permission.VIEW_ALL_EVENTS,
    Permission.MANAGE_REGISTRATIONS,
    Permission.VIEW_REGISTRATIONS,
    Permission.ASSIGN_VOLUNTEERS,
    Permission.VIEW_VOLUNTEERS,
    Permission.INVITE_SCHOOLS,
    Permission.MANAGE_SCHOOLS,
    Permission.MANAGE_USERS,
    Permission.VIEW_ANALYTICS,
    Permission.MANAGE_COMMITTEE,
  ],
  [UserRole.ADMIN]: [
    Permission.CREATE_EVENT,
    Permission.UPDATE_EVENT,
    Permission.DELETE_EVENT,
    Permission.VIEW_ALL_EVENTS,
    Permission.MANAGE_REGISTRATIONS,
    Permission.VIEW_REGISTRATIONS,
    Permission.ASSIGN_VOLUNTEERS,
    Permission.VIEW_VOLUNTEERS,
    Permission.INVITE_SCHOOLS,
    Permission.MANAGE_SCHOOLS,
    Permission.MANAGE_USERS,
    Permission.VIEW_ANALYTICS,
    Permission.MANAGE_COMMITTEE,
  ],
  [UserRole.ORGANIZER]: [
    Permission.CREATE_EVENT,
    Permission.UPDATE_EVENT,
    Permission.VIEW_ALL_EVENTS,
    Permission.MANAGE_REGISTRATIONS,
    Permission.VIEW_REGISTRATIONS,
    Permission.ASSIGN_VOLUNTEERS,
    Permission.VIEW_VOLUNTEERS,
    Permission.INVITE_SCHOOLS,
    Permission.VIEW_ANALYTICS,
  ],
  [UserRole.EDITOR]: [
    Permission.UPDATE_EVENT,
    Permission.VIEW_ALL_EVENTS,
    Permission.VIEW_REGISTRATIONS,
    Permission.VIEW_VOLUNTEERS,
  ],
  [UserRole.CONTRIBUTOR]: [
    Permission.VIEW_REGISTRATIONS,
    Permission.VIEW_VOLUNTEERS,
  ],
  [UserRole.MEMBER]: [
    Permission.VIEW_REGISTRATIONS,
  ],
  [UserRole.SCHOOL]: [
    Permission.VIEW_REGISTRATIONS,
  ],
  [UserRole.PUBLIC]: [],
}

/**
 * Check if user has a specific permission
 */
export function hasPermission(user: User, permission: Permission): boolean {
  const userPermissions = ROLE_PERMISSIONS[user.role] || []
  return userPermissions.includes(permission)
}

/**
 * Check if user has any of the specified permissions
 */
export function hasAnyPermission(user: User, permissions: Permission[]): boolean {
  return permissions.some(permission => hasPermission(user, permission))
}

/**
 * Check if user has all of the specified permissions
 */
export function hasAllPermissions(user: User, permissions: Permission[]): boolean {
  return permissions.every(permission => hasPermission(user, permission))
}

/**
 * Get all permissions for a user role
 */
export function getPermissionsForRole(role: UserRole): Permission[] {
  return ROLE_PERMISSIONS[role] || []
}

/**
 * Check if user can manage a specific event
 * Event managers can manage events they're assigned to
 */
export async function canManageEvent(
  user: User,
  eventId: string
): Promise<boolean> {
  // Admins and core committee can manage all events
  if (hasPermission(user, Permission.DELETE_EVENT)) {
    return true
  }

  // Organizers can manage all events (simplified - no assignment table)
  if (hasPermission(user, Permission.UPDATE_EVENT)) {
    return true
  }

  return false
}

