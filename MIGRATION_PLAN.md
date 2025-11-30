# Multi-Tenant Migration Plan

## Status: IN PROGRESS

This document tracks the migration from single-tenant VGVT platform to multi-tenant SaaS.

## Completed ✅

1. ✅ Multi-tenant Prisma schema created
2. ✅ Tenant utilities (`lib/tenant.ts`)
3. ✅ Tenant middleware foundation
4. ✅ Architecture documentation

## In Progress 🔄

1. 🔄 Update authentication to include `organizationId` in session
2. 🔄 Refactor all API routes to be tenant-aware
3. 🔄 Update UI components for tenant branding
4. 🔄 Create seed script with VGVT as first tenant

## Pending ⏳

1. ⏳ Update NextAuth types to include `organizationId`
2. ⏳ Update all API routes (events, media, registrations, etc.)
3. ⏳ Update frontend pages to load tenant context
4. ⏳ Add tenant switching/branding in UI
5. ⏳ Update validation utilities
6. ⏳ Create admin panel for tenant settings
7. ⏳ Update documentation

## Breaking Changes

### Database
- **All existing data will be lost** - This is a complete schema rewrite
- Need to run `prisma db push` or migrations
- VGVT data will be re-seeded as first tenant

### API Routes
- All routes now require `organizationId` context
- Routes must filter by `organizationId`
- No more hard-coded limits (3 events/year)

### Authentication
- Session now includes `organizationId`
- Users are scoped to organizations
- Email uniqueness is per-tenant, not global

### Frontend
- Pages need to load tenant context
- Branding is dynamic per tenant
- Public routes may use `/org-slug/...` pattern

## Next Steps

1. Update `lib/auth.ts` to include organizationId in session
2. Update `types/next-auth.d.ts` for organizationId
3. Refactor one API route as example (events)
4. Create seed script
5. Test with VGVT tenant

## Testing Strategy

1. Seed VGVT as first tenant
2. Create test user in VGVT
3. Verify data isolation
4. Create second test tenant
5. Verify complete isolation
6. Test limits enforcement

