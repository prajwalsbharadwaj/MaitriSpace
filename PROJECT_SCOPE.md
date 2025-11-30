# VGVT Platform - Simplified Project Scope

## Core Principles
- ✅ Light & Low Maintenance
- ✅ Easy for elders/coordinators to use
- ✅ Easy to deploy on Vercel
- ✅ Minimal clicks
- ✅ No unnecessary complexity

## Removed Complexity
- ❌ Heavy admin panels
- ❌ Complex approval pipelines
- ❌ Multi-level user hierarchy
- ❌ Deep workflow engines
- ❌ Overstuffed dashboards
- ❌ Complex role-based systems

## Public Website Pages
1. **Home**
2. **About**
3. **Activities**
4. **Events** (simple listing)
5. **Gallery** (photos grouped by year)
6. **Contact**
7. **Contributions/Articles** (optional)

## Member Portal

### User Roles (3 only)
- **ADMIN** → 2-3 trusted people
- **ORGANIZER** → event coordinators
- **CONTRIBUTOR** → schools + volunteers

### Features
- Login
- Upload media (images/videos → Cloudinary)
- Create/Update event details
- Add article/contribution
- Simple visibility toggle: **Visible / Hidden** (no complex approvals)

## Tech Stack

### Frontend
- Next.js (App Router)
- TailwindCSS

### Backend
- Next.js API Routes (no extra server)
- Prisma ORM

### Database
- PlanetScale (lightweight, free tier)

### Media Storage
- Cloudinary

### Auth
- NextAuth (credentials only - no OAuth)

## Simplified Database Schema

### User
- id
- name
- email
- passwordHash
- role: "ADMIN" | "ORGANIZER" | "CONTRIBUTOR"

### Event
- id
- title
- description
- date
- images[] (optional)
- visible: boolean
- createdBy

### Media
- id
- url
- uploadedBy
- visible: boolean
- eventId?: optional

### Article / Contribution
- id
- title
- content
- author
- visible: boolean

## Minimal UI Components Needed
- Navbar
- Footer
- Hero Section
- EventCard
- MediaGrid
- LoginForm
- Dashboard (very small)
- UploadMedia Form
- AddEvent Form
- Contribution Form

## Key Constraints
- Max 3 events per year
- Occasional media uploads
- Schools get basic user accounts
- Simple public site + member login
- No complicated dashboards or workflows

