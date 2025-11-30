# NextAuth Implementation for VGVT

## Overview

Credential-based authentication system with role-based access control (RBAC) for VGVT platform.

## Features

✅ **Email + Password Authentication**
- Secure password hashing with bcrypt
- JWT-based sessions
- 30-day session duration

✅ **Role-Based Access Control**
- 4 roles: ADMIN, ORGANIZER, CONTRIBUTOR, SCHOOL
- Role hierarchy and permission checks
- Protected routes with middleware

✅ **API Routes**
- `/api/auth/signup` - User registration
- `/api/auth/assign-role` - Role assignment (Admin only)
- `/api/auth/[...nextauth]` - NextAuth handler

✅ **Protected Routes**
- `/dashboard` - All authenticated users
- `/admin` - Admin only

## Files Created

### Core Auth Files
- `lib/auth.ts` - NextAuth configuration
- `lib/auth-helpers.ts` - Helper functions for auth checks
- `types/next-auth.d.ts` - TypeScript type definitions
- `middleware.ts` - Route protection middleware

### API Routes
- `app/api/auth/[...nextauth]/route.ts` - NextAuth handler
- `app/api/auth/signup/route.ts` - User registration
- `app/api/auth/assign-role/route.ts` - Role assignment

### Pages
- `app/login/page.tsx` - Login page
- `app/signup/page.tsx` - Signup page
- `app/dashboard/page.tsx` - User dashboard
- `app/admin/page.tsx` - Admin panel

### Components
- `components/SessionProvider.tsx` - Session provider wrapper
- `components/LogoutButton.tsx` - Logout button
- `components/RoleSelector.tsx` - Role selector (Admin)
- `components/Navbar.tsx` - Updated with auth links

## Database Schema Updates

### User Model
- Added `passwordHash` field (optional, for credential auth)
- Added `SCHOOL` role to UserRole enum

## Setup

### 1. Environment Variables

Add to `.env`:
```env
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

Generate secret:
```bash
openssl rand -base64 32
```

### 2. Update Database Schema

```bash
npm run db:generate
npm run db:push
```

### 3. Create First Admin User

Use signup API or seed script:
```bash
npm run db:seed
```

## Usage

### Sign Up

```typescript
POST /api/auth/signup
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "CONTRIBUTOR" // Optional, defaults to CONTRIBUTOR
}
```

### Sign In

Users sign in via `/login` page, which uses NextAuth credentials provider.

### Role Assignment (Admin Only)

```typescript
PATCH /api/auth/assign-role
{
  "userId": "user-id",
  "role": "ORGANIZER"
}
```

### Check Authentication

```typescript
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

const session = await getServerSession(authOptions)
if (session) {
  // User is authenticated
  console.log(session.user.role)
}
```

### Check Roles

```typescript
import { requireAdmin, requireRole, isAdmin } from '@/lib/auth-helpers'

// Require admin
const user = await requireAdmin()

// Require specific role
const user = await requireRole('ORGANIZER')

// Check if admin
if (isAdmin(session.user.role)) {
  // Admin only code
}
```

## Route Protection

### Middleware

The `middleware.ts` file protects:
- `/dashboard/*` - Requires authentication
- `/admin/*` - Requires ADMIN role

### Manual Protection

```typescript
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function ProtectedPage() {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    redirect('/login')
  }
  
  if (session.user.role !== 'ADMIN') {
    redirect('/dashboard')
  }
  
  // Page content
}
```

## Role Hierarchy

1. **ADMIN** - Full access, can manage users and roles
2. **ORGANIZER** - Can create/manage events
3. **CONTRIBUTOR** - Can upload media, create content
4. **SCHOOL** - Basic access, can register for events

## Security Features

- ✅ Password hashing with bcrypt (10 rounds)
- ✅ JWT-based sessions
- ✅ Secure cookie handling
- ✅ CSRF protection (NextAuth built-in)
- ✅ Role-based route protection
- ✅ Input validation on signup

## Testing

1. **Sign Up**: Visit `/signup` and create an account
2. **Sign In**: Visit `/login` and sign in
3. **Dashboard**: Access `/dashboard` (requires auth)
4. **Admin Panel**: Access `/admin` (requires ADMIN role)

## Next Steps

- [ ] Add password reset functionality
- [ ] Add email verification
- [ ] Add profile management
- [ ] Add session management
- [ ] Add OAuth providers (Google, etc.) if needed

