import { UserRole } from '@prisma/client'
import 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      email: string
      name: string
      role: UserRole
      organizationId: string // Multi-tenant: user's organization
    }
  }

  interface User {
    id: string
    email: string
    name: string
    role: UserRole
    organizationId: string // Multi-tenant: user's organization
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    role: UserRole
    organizationId: string // Multi-tenant: user's organization
  }
}

