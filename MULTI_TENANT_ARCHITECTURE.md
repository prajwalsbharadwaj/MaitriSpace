# Multi-Tenant SaaS Architecture

## Overview

This platform is a **multi-tenant SaaS** for NGOs, trusts, and community organizations. Each organization is a completely isolated tenant with their own:
- Data (users, events, media, contributions)
- Branding (colors, logo, name)
- Configuration (event limits, storage, features)
- Subscription/license tier

## Core Principles

1. **No Hard-Coded Data** - Everything is configurable per tenant
2. **Complete Isolation** - Tenants cannot access each other's data
3. **Scalable** - Easy to onboard new NGOs
4. **Configurable** - All limits and features are tenant-specific

## Data Model

### Organization (Tenant)
- Core tenant information
- Subscription/license tier
- Active status
- Created date

### TenantConfig
- Branding (primary color, logo URL, organization name)
- Event limits (max events per year, max sessions per event)
- Media storage settings
- Approval modes (auto-approve vs manual)
- Feature flags (premium features)

### LicenseTier
- Storage limits
- Site visitor limits
- Feature access
- Pricing (for future Stripe integration)

### All Tenant-Aware Models
- User (scoped to organization)
- Event (scoped to organization)
- EventSession (scoped to event, which is scoped to organization)
- Media (scoped to organization)
- Contribution (scoped to organization)
- Registration (scoped to organization)
- School (scoped to organization)

## Authentication Flow

1. User signs up/logs in with email + password
2. System identifies which organization they belong to
3. Session includes `organizationId` + `userId`
4. All subsequent requests are scoped to that organization

## Middleware

- Validates tenant context on every request
- Enforces data isolation
- Checks license limits
- Applies tenant branding

## API Routes

All routes:
- Extract `organizationId` from session/context
- Filter queries by `organizationId`
- Enforce tenant-specific limits from `TenantConfig`
- Return tenant-specific branding

## Public Website

- Routes: `/{organizationSlug}/...` or subdomain-based
- Loads tenant config for branding
- Shows only that tenant's data
- Fully editable by tenant admins

## Admin Dashboard

- Tenant settings management
- User management (scoped to tenant)
- Content approval
- Analytics (tenant-scoped)
- License/subscription management

## Seed Data

- VGVT as first tenant (demo data)
- Optional: Second demo tenant
- All data properly scoped

