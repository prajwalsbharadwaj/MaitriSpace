# College Cultural Organization Platform - Architecture

## High-Level Architecture

### Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Database**: Prisma ORM (with PlanetScale/PostgreSQL)
- **Auth**: NextAuth.js (Email OTP + Google OAuth)
- **Styling**: TailwindCSS
- **Deployment**: Vercel

### Folder Structure

```
/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth routes
│   │   ├── login/
│   │   └── verify-otp/
│   ├── (public)/                 # Public pages
│   │   ├── page.tsx              # Home
│   │   ├── events/
│   │   ├── gallery/
│   │   └── about/
│   ├── (dashboard)/              # Protected routes
│   │   ├── dashboard/
│   │   ├── events/
│   │   ├── registrations/
│   │   └── volunteers/
│   ├── api/                      # API Routes
│   │   ├── auth/
│   │   ├── events/
│   │   ├── registrations/
│   │   ├── volunteers/
│   │   ├── schools/
│   │   └── notifications/
│   └── layout.tsx
│
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Seed data
│
├── lib/
│   ├── db.ts                     # Prisma client
│   ├── auth.ts                   # NextAuth config
│   ├── services/
│   │   ├── notification.service.ts
│   │   ├── access-control.service.ts
│   │   └── analytics.service.ts
│   ├── utils/
│   │   ├── validation.ts
│   │   └── helpers.ts
│   └── types/
│       └── index.ts              # TypeScript types
│
├── components/
│   ├── ui/                       # Reusable UI components
│   ├── events/
│   ├── registrations/
│   └── volunteers/
│
├── hooks/                        # React hooks
│
├── public/                       # Static assets
│
├── .env.local                    # Environment variables
├── .env.example
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## Core Principles
- ✅ Lightweight & minimal
- ✅ Easy to deploy on Vercel
- ✅ Simple validation logic
- ✅ Modular architecture
- ✅ Production-ready structure

