# MaitriSpace - Multi-Tenant NGO SaaS Platform

A comprehensive, modern SaaS platform designed specifically for NGOs to manage events, donations, volunteers, media, and engage with their communities—all in one place.

## 🚀 Features

### Core Modules
- **Events Management**: Create, manage, and promote events with categories, recurrence, RSVP, and media galleries
- **Media Library**: Upload, organize, and share photos, videos, and documents with tenant-wise storage limits
- **Announcements**: Time-bound announcements with auto-expiry and homepage push
- **Volunteer Management**: Recruit, schedule, and track volunteers with hours and assignments
- **Donation Management**: Accept donations, track contributions, and generate receipts
- **Fundraising Campaigns**: Launch and manage fundraising campaigns with goal tracking
- **Impact Reports**: Create and share impact reports with flexible metrics
- **Communication Tools**: Send newsletters, announcements, and updates
- **Submission Forms**: Create custom forms for volunteers, schools, feedback, and more
- **Documents & Reports**: Organize annual reports, meeting minutes, and project documentation

### Mobile-First UX
- **Swipe Gestures**: Swipe down to refresh, swipe up to expand cards
- **Long-Press Actions**: Quick actions menu for edit, share, delete, mark featured
- **Double-Tap Interactions**: Like/bookmark events with smooth animations
- **Smooth Animations**: Framer Motion powered transitions throughout
- **Responsive Design**: Mobile-first, works beautifully on all devices

### Multi-Tenant Architecture
- Complete tenant isolation
- Tenant-based routing (`/{tenant}/public`, `/{tenant}/dashboard`)
- Customizable branding per tenant
- Flexible pricing tiers (Free, Basic, Professional, Enterprise)
- Scalable and secure

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: Prisma ORM + MySQL (PlanetScale compatible)
- **Authentication**: NextAuth.js
- **Storage**: Cloudinary (for media)
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Deployment**: Vercel-ready

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- MySQL database (or PlanetScale account)
- Cloudinary account (optional but recommended)

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone <repository-url>
cd maitriSpace
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
```bash
cp .env.example .env
```

Edit `.env` and configure:
- `DATABASE_URL` - Your MySQL connection string
- `NEXTAUTH_URL` - Your app URL
- `NEXTAUTH_SECRET` - Generate with `openssl rand -base64 32`
- `CLOUDINARY_*` - Optional, for media uploads

### 4. Database Setup
```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push

# Seed initial data (creates VGVT tenant)
npm run db:seed
```

### 5. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

## 👤 Default Tenant (VGVT)

After seeding:
- **URL**: `http://localhost:3000/vgvt/public`
- **Dashboard**: `http://localhost:3000/vgvt/dashboard`
- **Email**: `bharadwajsprajwal19@gmail.com`
- **Password**: `vgvt123`

## 📁 Project Structure

```
/
├── app/                    # Next.js App Router
│   ├── [tenant]/          # Tenant-specific routes
│   │   ├── dashboard/     # Admin dashboard
│   │   └── public/        # Public pages
│   ├── api/               # API routes
│   └── ...                # Other pages
├── components/            # React components
│   ├── mobile/           # Mobile gesture components
│   └── ...               # Other components
├── lib/                   # Utilities
│   ├── db.ts             # Prisma client
│   ├── auth.ts           # NextAuth config
│   ├── tenant.ts         # Tenant utilities
│   └── api-helpers.ts    # API helpers
├── prisma/               # Database
│   ├── schema.prisma    # Database schema
│   └── seed.ts          # Seed script
└── public/              # Static assets
```

## 🎯 Key Features

### Mobile Gestures
- **Pull-to-Refresh**: Swipe down on lists to refresh
- **Expandable Cards**: Swipe up to see more details
- **Quick Actions**: Long-press for action menu
- **Like/Bookmark**: Double-tap to like events

### Tenant Management
- Generic onboarding flow
- Custom branding (logo, colors)
- Flexible pricing tiers
- Storage and usage limits

### Role-Based Access
- PUBLIC (view-only)
- MEMBER (basic access)
- EDITOR (content management)
- ADMIN (full access)
- OWNER (organization owner)

## 📚 Documentation

- [Implementation Report](./IMPLEMENTATION_REPORT.md) - Detailed feature list
- [UI/UX Improvements](./UI_UX_IMPROVEMENTS.md) - Design decisions
- [Project Review](./PROJECT_REVIEW_SUMMARY.md) - Architecture overview

## 🔒 Security

- Multi-tenant data isolation
- Role-based access control
- Secure authentication
- Input validation
- SQL injection protection (Prisma)

## 🚢 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

### Manual Deployment
```bash
npm run build
npm start
```

## 🤝 Contributing

This is a private project. For questions or issues, please contact the maintainer.

## 📄 License

Private - All rights reserved

## 🙏 Acknowledgments

Built with ❤️ for NGOs making a difference in their communities.
