# 🚀 Getting Started - Complete Setup Guide

This guide will help you get the VGVT platform running from scratch.

## ✅ Quick Checklist

- [ ] Node.js 18+ installed
- [ ] PlanetScale account created (or local MySQL)
- [ ] Cloudinary account created (optional but recommended)
- [ ] Environment variables configured
- [ ] Database schema pushed
- [ ] Admin account created
- [ ] Development server running

---

## Step 1: Verify Prerequisites

### Check Node.js Version
```bash
node -v
# Should be v18.0.0 or higher
```

### Check npm
```bash
npm -v
```

If Node.js is not installed, download from [nodejs.org](https://nodejs.org/)

---

## Step 2: Install Dependencies

```bash
cd "/Users/prajwal/Documents/VGVT DESKTOP ONLINE"
npm install
```

This installs all required packages including:
- Next.js, React, TypeScript
- Prisma, NextAuth
- Cloudinary, TailwindCSS

---

## Step 3: Set Up Environment Variables

### Create .env File

```bash
cp env.template .env
```

### Required Variables (MUST HAVE)

Edit `.env` and set these:

```env
# Database - Get from PlanetScale dashboard
DATABASE_URL="mysql://[USERNAME]:[PASSWORD]@[HOST]/[DATABASE]?sslaccept=strict"

# NextAuth - Generate secret
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### Optional Variables (Recommended)

```env
# App URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Cloudinary (for media uploads)
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
```

---

## Step 4: Set Up Database

### Option A: PlanetScale (Recommended)

1. **Sign up** at [planetscale.com](https://planetscale.com) (free tier available)

2. **Create database:**
   - Go to dashboard
   - Click "Create database"
   - Name: `vgvt-platform`
   - Region: Choose closest
   - Click "Create"

3. **Get connection string:**
   - Click on your database
   - Go to "Connect" tab
   - Select "Prisma" from dropdown
   - Copy connection string
   - Paste into `.env` as `DATABASE_URL`

4. **Install PlanetScale CLI** (optional, for local development):
   ```bash
   brew install planetscale/tap/pscale
   pscale auth login
   ```

### Option B: Local MySQL

1. Install MySQL locally
2. Create database:
   ```sql
   CREATE DATABASE vgvt_platform;
   ```
3. Update `.env`:
   ```env
   DATABASE_URL="mysql://root:password@localhost:3306/vgvt_platform"
   ```

---

## Step 5: Initialize Database

### Generate Prisma Client
```bash
npm run db:generate
```

### Push Schema to Database
```bash
npm run db:push
```

This creates all tables in your database.

### Seed Initial Data (Optional)
```bash
npm run db:seed
```

This creates:
- Admin user: `admin@vgvt.org` / `admin123`
- Organizer user: `organizer@vgvt.org` / `organizer123`
- Contributor user: `contributor@vgvt.org` / `contributor123`
- Sample event
- Sample school
- Sample registration

**⚠️ Change passwords in production!**

---

## Step 6: Set Up Cloudinary (Optional but Recommended)

1. **Sign up** at [cloudinary.com](https://cloudinary.com) (free tier available)

2. **Get credentials:**
   - Go to Dashboard
   - Copy:
     - Cloud Name
     - API Key
     - API Secret

3. **Add to `.env`:**
   ```env
   CLOUDINARY_CLOUD_NAME="your-cloud-name"
   CLOUDINARY_API_KEY="your-api-key"
   CLOUDINARY_API_SECRET="your-api-secret"
   ```

**Note:** Without Cloudinary, media uploads will fail. You can still use the platform for other features.

---

## Step 7: Create Your Admin Account

### Method 1: Use Seed Script (Easiest)

1. Edit `prisma/seed.ts` and change the admin email to yours:
   ```typescript
   const admin = await prisma.user.upsert({
     where: { email: 'your-email@example.com' }, // Change this
     // ...
   })
   ```

2. Run seed:
   ```bash
   npm run db:seed
   ```

3. Sign in at `/login` with your email and the password you set in seed.ts

### Method 2: Sign Up Then Promote

1. Start dev server:
   ```bash
   npm run dev
   ```

2. Go to `http://localhost:3000/signup`
3. Create account with your email
4. Open Prisma Studio:
   ```bash
   npm run db:studio
   ```
5. Find your user and change `role` to `ADMIN`
6. Sign in at `/login`

---

## Step 8: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

You should see the homepage!

---

## Step 9: Verify Everything Works

### Test Authentication
1. Go to `/login`
2. Sign in with admin account
3. Should redirect to `/dashboard`

### Test Admin Panel
1. Go to `/admin`
2. Should see user management
3. Go to `/admin/media` to see media management

### Test Event Creation
1. Go to `/dashboard/events`
2. Click "Create Event"
3. Fill form and submit
4. Should create event (max 3 per year)

### Test Media Upload
1. Go to `/dashboard/media/upload`
2. Upload an image
3. Go to `/admin/media`
4. Toggle visibility to make it visible
5. Check `/gallery` - should appear

---

## Common Issues & Solutions

### Issue: "Can't reach database server"
**Solution:**
- Verify `DATABASE_URL` in `.env`
- Check PlanetScale database is active
- Ensure connection string includes `?sslaccept=strict`

### Issue: "NEXTAUTH_SECRET is missing"
**Solution:**
- Add `NEXTAUTH_SECRET` to `.env`
- Generate with: `openssl rand -base64 32`
- Restart dev server

### Issue: "Cloudinary not configured"
**Solution:**
- Add Cloudinary credentials to `.env`
- Or skip media uploads for now

### Issue: Build fails with TypeScript errors
**Solution:**
- Run: `npm run db:generate`
- Check for missing imports
- Run: `npm run lint` to see errors

### Issue: "Module not found"
**Solution:**
- Run: `npm install`
- Check `package.json` has all dependencies

---

## Next Steps After Setup

1. **Customize Content:**
   - Edit `content/site.json` for page content
   - Update homepage, about page, etc.

2. **Create Events:**
   - Go to `/dashboard/events/create`
   - Create your first event

3. **Upload Media:**
   - Go to `/dashboard/media/upload`
   - Upload photos
   - Approve in `/admin/media`

4. **Invite Users:**
   - Use `/signup` or `/admin` to manage users

---

## Production Deployment

See `README.md` for Vercel deployment guide.

---

## Quick Reference Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server

# Database
npm run db:generate      # Generate Prisma Client
npm run db:push          # Push schema
npm run db:studio        # Open Prisma Studio (GUI)
npm run db:seed          # Seed database

# Deployment
./deploy.sh              # Run deployment checks
```

---

## Need Help?

- Check `README.md` for detailed documentation
- Review error messages in terminal
- Check database connection in Prisma Studio
- Verify environment variables are set correctly

---

**You're all set! 🎉**

Start with `npm run dev` and visit `http://localhost:3000`

