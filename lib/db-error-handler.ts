/**
 * Database Error Handler
 * Provides utilities for handling database connection errors gracefully
 */

export interface DatabaseError {
  code: string
  message: string
  isConnectionError: boolean
}

export function isDatabaseConnectionError(error: any): boolean {
  if (!error) return false
  
  const errorMessage = error?.message?.toLowerCase() || ''
  const errorCode = error?.code || ''
  
  // Check for common database connection error patterns
  return (
    errorMessage.includes("can't reach database") ||
    errorMessage.includes("connection") ||
    errorMessage.includes("timeout") ||
    errorCode === 'P1001' || // Prisma connection error
    errorCode === 'P1002' || // Prisma connection timeout
    errorCode === 'P1003' || // Prisma database not found
    errorCode === 'ECONNREFUSED' ||
    errorCode === 'ETIMEDOUT'
  )
}

export function getDatabaseErrorMessage(error: any): string {
  if (isDatabaseConnectionError(error)) {
    return 'Database connection unavailable. Please check your database configuration and ensure the database server is running.'
  }
  
  return error?.message || 'An unexpected database error occurred.'
}

/**
 * Wraps a database query with error handling
 */
export async function withDatabaseErrorHandling<T>(
  queryFn: () => Promise<T>,
  fallback?: T
): Promise<T | null> {
  try {
    return await queryFn()
  } catch (error: any) {
    console.error('Database error:', error)
    
    if (isDatabaseConnectionError(error)) {
      console.error('Database connection error detected')
      return fallback ?? null
    }
    
    // Re-throw non-connection errors
    throw error
  }
}

