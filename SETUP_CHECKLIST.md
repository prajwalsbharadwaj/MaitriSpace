# ✅ Setup Checklist - Get Your Platform Working

Use this checklist to ensure everything is set up correctly.

## Pre-Setup

- [ ] Node.js 18+ installed (`node -v`)
- [ ] npm installed (`npm -v`)
- [ ] Git repository cloned/initialized

## Step 1: Install Dependencies

```bash
npm install
```

- [ ] Dependencies installed without errors
- [ ] `node_modules` folder exists

## Step 2: Environment Variables

- [ ] `.env` file created (from `env.template`)
- [ ] `DATABASE_URL` set (PlanetScale or local MySQL)
- [ ] `NEXTAUTH_URL` set to `http://localhost:3000`
- [ ] `NEXTAUTH_SECRET` generated and set
- [ ] `CLOUDINARY_*` variables set (optional but recommended)

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

## Step 3: Database Setup

### PlanetScale Setup
- [ ] PlanetScale account created
- [ ] Database `vgvt-platform` created
- [ ] Connection string copied to `.env`
- [ ] Connection string includes `?sslaccept=strict`

### Database Initialization
```bash
npm run db:generate
npm run db:push
```

- [ ] Prisma Client generated successfully
- [ ] Schema pushed to database without errors
- [ ] Tables created (User, Event, Media, School, Registration)

**Verify:**
```bash
npm run db:studio
# Should open Prisma Studio showing your tables
```

## Step 4: Create Admin Account

Choose one method:

### Method A: Seed Script
- [ ] Edit `prisma/seed.ts` with your email
- [ ] Run `npm run db:seed`
- [ ] Admin account created

### Method B: Sign Up + Promote
- [ ] Start dev server: `npm run dev`
- [ ] Visit `/signup` and create account
- [ ] Open Prisma Studio: `npm run db:studio`
- [ ] Find your user and change `role` to `ADMIN`

- [ ] Can sign in at `/login` with admin account

## Step 5: Build Verification

```bash
npm run build
```

- [ ] Build completes without errors
- [ ] Only warnings (no TypeScript errors)
- [ ] `.next` folder created

## Step 6: Start Development Server

```bash
npm run dev
```

- [ ] Server starts on `http://localhost:3000`
- [ ] No errors in terminal
- [ ] Homepage loads

## Step 7: Test Core Features

### Authentication
- [ ] Can visit `/login`
- [ ] Can sign in with admin account
- [ ] Redirects to `/dashboard` after login
- [ ] Can see user info in dashboard

### Admin Panel
- [ ] Can access `/admin` (as admin)
- [ ] Can see user management table
- [ ] Can change user roles
- [ ] Can access `/admin/media`

### Events
- [ ] Can access `/dashboard/events` (as admin/organizer)
- [ ] Can create event at `/dashboard/events/create`
- [ ] Event appears in list
- [ ] Can edit event
- [ ] Can delete event
- [ ] Public events page `/events` shows visible events

### Media (if Cloudinary configured)
- [ ] Can access `/dashboard/media/upload`
- [ ] Can upload image
- [ ] Media appears in `/admin/media` (hidden)
- [ ] Can toggle visibility
- [ ] Visible media appears in `/gallery`

## Step 8: Verify Public Pages

- [ ] `/` - Homepage loads
- [ ] `/about` - About page loads
- [ ] `/events` - Events page loads (may be empty)
- [ ] `/gallery` - Gallery loads (may be empty)
- [ ] `/contributions` - Contributions page loads
- [ ] `/contact` - Contact page loads

## Common Issues Checklist

### Build Fails
- [ ] Run `npm run db:generate` first
- [ ] Check for TypeScript errors
- [ ] Verify all imports are correct

### Database Connection Fails
- [ ] Verify `DATABASE_URL` format
- [ ] Check PlanetScale database is active
- [ ] Ensure connection string has `?sslaccept=strict`

### Authentication Fails
- [ ] `NEXTAUTH_SECRET` is set
- [ ] `NEXTAUTH_URL` matches your dev URL
- [ ] Restart dev server after changing `.env`

### Media Upload Fails
- [ ] Cloudinary credentials are set
- [ ] Or skip media features for now

## Production Readiness

Before deploying:

- [ ] All environment variables set in Vercel
- [ ] Database connection works from production
- [ ] Build succeeds: `npm run build`
- [ ] Admin account created in production
- [ ] Default passwords changed
- [ ] Cloudinary configured (if using media)

## Quick Test Commands

```bash
# Check Node version
node -v

# Check dependencies
npm list --depth=0

# Generate Prisma Client
npm run db:generate

# Test build
npm run build

# Start dev server
npm run dev

# Open database GUI
npm run db:studio
```

## Success Indicators

✅ **You're ready when:**
- Build completes without errors
- Dev server starts successfully
- Can sign in as admin
- Can access admin panel
- Can create events
- Public pages load

## Need Help?

1. Check `GETTING_STARTED.md` for detailed steps
2. Check `README.md` for full documentation
3. Review error messages in terminal
4. Check database connection in Prisma Studio
5. Verify all environment variables are set

---

**Once all checkboxes are checked, you're ready to go! 🎉**

