'use client'

import { Component, ReactNode } from 'react'
import { isDatabaseConnectionError } from '@/lib/db-error-handler'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      const isDbError = isDatabaseConnectionError(this.state.error)

      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
          <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
            <div className="text-center">
              <div className="text-5xl mb-4">⚠️</div>
              <h1 className="text-2xl font-bold text-gray-900 mb-4">
                {isDbError ? 'Database Connection Error' : 'Something went wrong'}
              </h1>
              <p className="text-gray-600 mb-6">
                {isDbError
                  ? 'Unable to connect to the database. Please check your database configuration and ensure the server is running.'
                  : 'An unexpected error occurred. Please try again later.'}
              </p>
              {isDbError && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-left">
                  <p className="text-sm text-yellow-800 font-semibold mb-2">Troubleshooting:</p>
                  <ul className="text-sm text-yellow-700 space-y-1 list-disc list-inside">
                    <li>Check your <code className="bg-yellow-100 px-1 rounded">.env</code> file</li>
                    <li>Verify <code className="bg-yellow-100 px-1 rounded">DATABASE_URL</code> is correct</li>
                    <li>Ensure your database server is running</li>
                    <li>Check database connection settings</li>
                  </ul>
                </div>
              )}
              <button
                onClick={() => {
                  this.setState({ hasError: false, error: null })
                  window.location.reload()
                }}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

