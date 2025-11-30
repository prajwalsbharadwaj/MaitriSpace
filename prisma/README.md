# VGVT Prisma Schema

Simplified Prisma schema for Vignana Gnana Vikasa Trust® platform.

## Models

### User
- `id`: String (cuid)
- `name`: String
- `email`: String (unique)
- `role`: UserRole enum (ADMIN, ORGANIZER, CONTRIBUTOR)
- `createdAt`: DateTime

### Event
- `id`: String (cuid)
- `title`: String
- `description`: String? (optional, Text)
- `date`: DateTime
- `visible`: Boolean (default: true)
- `createdAt`: DateTime
- `createdBy`: User (relation)

### Media
- `id`: String (cuid)
- `url`: String
- `caption`: String? (optional)
- `eventId`: String? (optional, relation to Event)
- `visible`: Boolean (default: true)
- `createdAt`: DateTime
- `uploadedBy`: User (relation)

### School
- `id`: String (cuid)
- `name`: String
- `contactEmail`: String? (optional, unique)
- `approved`: Boolean (default: false)
- `createdAt`: DateTime
- `user`: User? (optional relation)

### Registration
- `id`: String (cuid)
- `eventId`: String (relation to Event)
- `userId`: String (relation to User)
- `status`: RegistrationStatus enum (PENDING, CONFIRMED, CANCELLED, ATTENDED)
- `createdAt`: DateTime

## Enums

### UserRole
- `ADMIN`
- `ORGANIZER`
- `CONTRIBUTOR`

### RegistrationStatus
- `PENDING`
- `CONFIRMED`
- `CANCELLED`
- `ATTENDED`

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your DATABASE_URL
   ```

3. **Generate Prisma Client**:
   ```bash
   npm run db:generate
   ```

4. **Push schema to database**:
   ```bash
   npm run db:push
   ```

5. **Seed database** (optional):
   ```bash
   npm run db:seed
   ```

## Database Commands

- `npm run db:generate` - Generate Prisma Client
- `npm run db:push` - Push schema to database (development)
- `npm run db:migrate` - Create migration (production)
- `npm run db:studio` - Open Prisma Studio
- `npm run db:seed` - Seed database with sample data

## PlanetScale Migration

See `migrations/PLANETSCALE_MIGRATION.md` for detailed migration guide.

## Notes

- **Relation Mode**: Set to `prisma` for PlanetScale compatibility (no foreign keys)
- **Indexes**: Added on frequently queried fields (email, role, date, visible, etc.)
- **Cascade Deletes**: Events and Registrations cascade on user/event deletion
- **Optional Relations**: Media can exist without Event, School can exist without User

