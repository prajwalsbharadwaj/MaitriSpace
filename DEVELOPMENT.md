# MaitriSpace - Development Guide

## 📁 Project Structure

### App Directory (`/app`)
- **Public Routes:** `/`, `/login`, `/onboard`, `/portfolio`
- **Tenant Routes:** `/[tenant]/dashboard/*`, `/[tenant]/public/*`
- **API Routes:** `/api/*` (all tenant-aware)

### Components (`/components`)
- **UI Components:** Reusable design system components
- **Feature Components:** EventCard, MediaGrid, etc.
- **Mobile Components:** Gesture-based interactions
- **Layout Components:** Navbar, Footer

### Libraries (`/lib`)
- **api-helpers.ts** - Tenant-aware API utilities
- **auth.ts** - NextAuth configuration
- **tenant.ts** - Multi-tenant utilities
- **services/** - Business logic (access control, analytics)
- **templates/** - Organization setup templates

## 🔄 Multi-Tenant Flow

1. **Organization Onboarding:**
   - User visits `/onboard`
   - Completes 8-step wizard
   - Creates organization + admin account
   - Redirects to `/[tenant-slug]/dashboard`

2. **Authentication:**
   - Login at `/login` (generic, not tenant-specific)
   - Session includes `organizationId`
   - Auto-redirects to tenant dashboard

3. **Tenant Isolation:**
   - All API routes filter by `organizationId`
   - Middleware enforces tenant access
   - Data completely isolated per tenant

## 🛠️ Development Workflow

### Adding a New Feature

1. **Create API Route:**
   ```typescript
   // app/api/feature/route.ts
   import { withTenantAPI } from '@/lib/api-helpers'
   
   export async function GET(request: NextRequest) {
     return withTenantAPI(request, async ({ organizationId, user }) => {
       // Feature logic - automatically tenant-scoped
     })
   }
   ```

2. **Create Page:**
   ```typescript
   // app/[tenant]/dashboard/feature/page.tsx
   export default async function FeaturePage({ params }: { params: { tenant: string } }) {
     // Server component - fetch tenant data
   }
   ```

3. **Add Components:**
   ```typescript
   // components/FeatureComponent.tsx
   'use client' // If using hooks
   ```

### Database Schema Changes

1. Update `prisma/schema.prisma`
2. Run `npx prisma db push` (development)
3. Or create migration: `npx prisma migrate dev`
4. Generate client: `npx prisma generate`

### Adding a New Tenant

1. Use onboarding flow at `/onboard`
2. Or seed manually in `prisma/seed.ts`

## 🔒 Security

- **Tenant Isolation:** All queries filter by `organizationId`
- **Authentication:** Required for dashboard routes
- **Role-Based Access:** Enforced in API routes
- **Input Validation:** All inputs validated
- **SQL Injection:** Protected by Prisma

## 🎨 Styling

- **Tailwind CSS** - Utility-first CSS
- **Design System:** Defined in `tailwind.config.ts`
- **Colors:** Primary (blue), Secondary (saffron), Tertiary (green)
- **Components:** Reusable UI components in `/components/ui`

## 📊 State Management

- **Server State:** Server components fetch data directly
- **Client State:** React hooks for UI state
- **Global State:** React Context (TenantContext for tenant data)
- **Form State:** Local component state

## 🚀 Performance

- **Code Splitting:** Automatic with Next.js App Router
- **Image Optimization:** Next.js Image component
- **Lazy Loading:** Dynamic imports for heavy components
- **Caching:** Next.js automatic caching

## 🐛 Debugging

- **Debug Logging:** `lib/debug.ts` (enabled in development)
- **Error Boundaries:** `components/ErrorBoundary.tsx`
- **Database Errors:** Handled gracefully with `lib/db-error-handler.ts`

## 📝 Code Style

- **TypeScript:** Strict mode enabled
- **Components:** Functional components
- **Naming:** PascalCase for components, camelCase for functions
- **Imports:** Absolute paths with `@/` alias

## 🔧 Common Tasks

### Create New Tenant
```typescript
// Use onboarding API
POST /api/organizations/onboard
```

### Add New Event
```typescript
// API route
POST /api/events
// Automatically scoped to user's organization
```

### Check Tenant Limits
```typescript
import { getTenantLimits } from '@/lib/tenant'
const limits = await getTenantLimits(organizationId)
```

## 📦 Dependencies

**Core:**
- next@14.0.4
- react@18.2.0
- typescript@5.3.3
- prisma@5.7.0
- next-auth@4.24.13

**UI:**
- tailwindcss@3.4.0
- framer-motion@10.18.0

**Utilities:**
- bcryptjs@2.4.3
- react-swipeable@7.0.2

## 🎯 Best Practices

1. **Always use `withTenantAPI`** for API routes
2. **Filter by `organizationId`** in all database queries
3. **Use server components** when possible
4. **Add `'use client'`** only when needed
5. **Handle errors gracefully** with error boundaries
6. **Validate all inputs** before processing
7. **Use TypeScript types** - avoid `any`

## 🔄 Migration Notes

- Legacy routes (`/dashboard`, `/admin`) redirect to tenant routes
- All new development should use `/[tenant]/...` pattern
- Old routes kept for backward compatibility

