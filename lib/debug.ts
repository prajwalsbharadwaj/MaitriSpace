/**
 * Centralized Debug Logging System
 * Use this for consistent debug logging across the entire project
 */

const DEBUG_ENABLED = process.env.NODE_ENV === 'development' || process.env.DEBUG === 'true'

export enum DebugCategory {
  API = 'API',
  AUTH = 'AUTH',
  TENANT = 'TENANT',
  DATABASE = 'DB',
  ROUTING = 'ROUTE',
  UI = 'UI',
  MIDDLEWARE = 'MIDDLEWARE',
  ERROR = 'ERROR',
  PERFORMANCE = 'PERF',
}

interface DebugLog {
  category: DebugCategory
  message: string
  data?: any
  timestamp: Date
}

class DebugLogger {
  private logs: DebugLog[] = []
  private maxLogs = 1000

  log(category: DebugCategory, message: string, data?: any) {
    if (!DEBUG_ENABLED) return

    const logEntry: DebugLog = {
      category,
      message,
      data,
      timestamp: new Date(),
    }

    this.logs.push(logEntry)
    if (this.logs.length > this.maxLogs) {
      this.logs.shift()
    }

    // Console output with color coding
    const colors: Record<DebugCategory, string> = {
      [DebugCategory.API]: '\x1b[36m', // Cyan
      [DebugCategory.AUTH]: '\x1b[33m', // Yellow
      [DebugCategory.TENANT]: '\x1b[35m', // Magenta
      [DebugCategory.DATABASE]: '\x1b[34m', // Blue
      [DebugCategory.ROUTING]: '\x1b[32m', // Green
      [DebugCategory.UI]: '\x1b[37m', // White
      [DebugCategory.MIDDLEWARE]: '\x1b[90m', // Gray
      [DebugCategory.ERROR]: '\x1b[31m', // Red
      [DebugCategory.PERFORMANCE]: '\x1b[93m', // Bright Yellow
    }

    const reset = '\x1b[0m'
    const color = colors[category] || reset
    const time = logEntry.timestamp.toISOString()

    console.log(
      `${color}[${category}]${reset} ${time} - ${message}`,
      data ? JSON.stringify(data, null, 2) : ''
    )
  }

  error(category: DebugCategory, message: string, error: any) {
    this.log(category, `ERROR: ${message}`, {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined,
    })
  }

  getLogs(category?: DebugCategory): DebugLog[] {
    if (category) {
      return this.logs.filter(log => log.category === category)
    }
    return [...this.logs]
  }

  clear() {
    this.logs = []
  }
}

export const debug = new DebugLogger()

// Convenience functions
export const debugAPI = (message: string, data?: any) => debug.log(DebugCategory.API, message, data)
export const debugAuth = (message: string, data?: any) => debug.log(DebugCategory.AUTH, message, data)
export const debugTenant = (message: string, data?: any) => debug.log(DebugCategory.TENANT, message, data)
export const debugDB = (message: string, data?: any) => debug.log(DebugCategory.DATABASE, message, data)
export const debugRoute = (message: string, data?: any) => debug.log(DebugCategory.ROUTING, message, data)
export const debugUI = (message: string, data?: any) => debug.log(DebugCategory.UI, message, data)
export const debugMiddleware = (message: string, data?: any) => debug.log(DebugCategory.MIDDLEWARE, message, data)
export const debugError = (message: string, error: any) => debug.error(DebugCategory.ERROR, message, error)
export const debugPerf = (message: string, data?: any) => debug.log(DebugCategory.PERFORMANCE, message, data)

