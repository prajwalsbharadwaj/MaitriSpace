# MaitriSpace - Multi-Tenant NGO/NPOs SaaS Platform

A comprehensive, modern SaaS platform designed specifically for NGOs, NPOs, schools, and community organizations to manage events, volunteers, media, and engage with their community—all in one place.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Set up database (configure DATABASE_URL in .env)
npx prisma db push

# Seed database with VGVT tenant
npm run db:seed

# Start development server
npm run dev
```

Visit `http://localhost:3000`

## 📋 Test Credentials

**VGVT Tenant:**
- Email: `bharadwajsprajwal19@gmail.com`
- Password: `vgvt123`
- Dashboard: `http://localhost:3000/vgvt/dashboard`

## 🏗️ Architecture

### Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Prisma + MySQL
- **Auth:** NextAuth.js
- **Animations:** Framer Motion

### Project Structure
```
/app
  /(public)          → Public SaaS pages (/, /login, /onboard)
  /[tenant]          → Tenant-specific routes
    /dashboard       → Tenant admin dashboard
    /public          → Tenant public pages
  /api               → API routes (tenant-aware)

/components
  /ui                → Reusable UI components
  /mobile            → Mobile gesture components
  /                  → Feature components

/lib
  /api-helpers       → Tenant-aware API utilities
  /services          → Business logic
  /templates         → Organization templates
  /tenant            → Multi-tenant utilities
```

## 🎯 Core Features

- ✅ **Multi-Tenant Architecture** - Complete tenant isolation
- ✅ **Event Management** - Create, manage, and track events
- ✅ **Media Library** - Upload and organize photos/videos
- ✅ **Volunteer Directory** - Manage volunteers and contacts
- ✅ **Organization Onboarding** - 8-step setup wizard
- ✅ **Role-Based Access** - OWNER, ADMIN, ORGANIZER, EDITOR, etc.
- ✅ **License Tiers** - FREE, BASIC, PROFESSIONAL, ENTERPRISE
- ✅ **Public Pages** - Tenant-specific public websites

## 🔐 Multi-Tenancy

Every organization is completely isolated:
- Data scoped by `organizationId`
- Tenant-specific branding and configuration
- License-based limits and features
- Secure tenant routing: `/[tenant]/dashboard`

## 📝 Environment Variables

Create `.env` file:
```env
DATABASE_URL="mysql://user:password@host:port/database"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

## 🛠️ Development

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start

# Database
npm run db:generate
npm run db:push
npm run db:seed
npm run db:studio
```

## 📚 Documentation

See `DEVELOPMENT.md` for detailed development guide and `DEPLOYMENT.md` for deployment instructions.

## 🐛 Troubleshooting

**Page not loading:**
1. Clear cache: `rm -rf .next`
2. Rebuild: `npm run build`
3. Restart: `npm run dev`

**Database errors:**
1. Check `.env` has correct `DATABASE_URL`
2. Verify database is running
3. Run: `npx prisma db push`

**Build errors:**
1. Run: `npx prisma generate`
2. Check: `npx tsc --noEmit`

## 📄 License

Private - MaitriSpace Platform
