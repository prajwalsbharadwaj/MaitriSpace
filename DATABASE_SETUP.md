# VGVT Database Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="mysql://root@127.0.0.1:3309/vgvt_platform?sslaccept=strict"
```

For PlanetScale production, use the connection string from your dashboard.

### 3. Generate Prisma Client

```bash
npm run db:generate
```

### 4. Push Schema to Database

**For Development (PlanetScale branch)**:
```bash
npm run db:push
```

**For Production (PlanetScale main)**:
Follow the migration guide in `prisma/migrations/PLANETSCALE_MIGRATION.md`

### 5. Seed Database (Optional)

```bash
npm run db:seed
```

## Schema Overview

### Models

1. **User** - Platform users (Admin, Organizer, Contributor)
2. **Event** - Events organized by VGVT
3. **Media** - Images/videos (optional event association)
4. **School** - School accounts (optional user association)
5. **Registration** - User registrations for events

### Key Features

- ✅ Simplified schema (5 models)
- ✅ Role-based access (3 roles)
- ✅ Event visibility control
- ✅ Media management with optional event linking
- ✅ School approval workflow
- ✅ Registration status tracking

## Database Scripts

| Command | Description |
|---------|-------------|
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:push` | Push schema (development) |
| `npm run db:migrate` | Create migration (production) |
| `npm run db:studio` | Open Prisma Studio GUI |
| `npm run db:seed` | Seed with sample data |

## PlanetScale Setup

See detailed guide: `prisma/migrations/PLANETSCALE_MIGRATION.md`

### Quick PlanetScale Setup

1. Install PlanetScale CLI: `brew install planetscale/tap/pscale`
2. Login: `pscale auth login`
3. Create database: `pscale database create vgvt-platform`
4. Get connection string from dashboard
5. Update `.env` with connection string
6. Run `npm run db:push`

## Environment Variables

Required:
- `DATABASE_URL` - MySQL connection string

Optional:
- `NEXT_PUBLIC_APP_URL` - App URL
- `NEXTAUTH_URL` - Auth callback URL
- `NEXTAUTH_SECRET` - Auth secret
- `CLOUDINARY_*` - Media storage
- `SMTP_*` - Email service

See `.env.example` for full list.

## Troubleshooting

### Connection Issues

- Verify `DATABASE_URL` format includes `?sslaccept=strict`
- Check PlanetScale branch is active
- Ensure Prisma Client is generated: `npm run db:generate`

### Schema Sync Issues

- Regenerate client: `npm run db:generate`
- Check relation mode is set to `prisma` in schema.prisma
- Verify PlanetScale branch connection

### Migration Issues

- Use `db:push` for development branches
- Use `db:migrate` for production (with deploy requests)
- See PlanetScale migration guide for branch workflow

