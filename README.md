# VGVT Platform

A modern digital platform for **Vignana Gnana Vikasa Trust®** - a non-profit organization focused on science education, yoga, and community development.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: Prisma ORM + PlanetScale (MySQL)
- **Authentication**: NextAuth.js (Credentials)
- **Storage**: Cloudinary (Media)
- **Styling**: TailwindCSS
- **Deployment**: Vercel

## ✨ Features

- ✅ Public website (Home, About, Events, Gallery, Contributions, Contact)
- ✅ Event management (max 3 events per year)
- ✅ Media upload with Cloudinary integration
- ✅ Admin approval workflow for media
- ✅ Role-based access control (ADMIN, ORGANIZER, CONTRIBUTOR, SCHOOL)
- ✅ User authentication and authorization
- ✅ Gallery grouped by year and event

---

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** 18+ installed ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **PlanetScale account** (free tier available) or local MySQL
- **Cloudinary account** (free tier available) - Optional but recommended
- **Git** for version control

---

## 🛠️ Local Development Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd "VGVT DESKTOP ONLINE"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the root directory:

```bash
cp env.template .env
```

Edit `.env` and fill in all required variables (see [Environment Variables](#-environment-variables) section below).

### 4. Database Setup

#### Option A: PlanetScale (Recommended)

1. **Create PlanetScale account** at [planetscale.com](https://planetscale.com)
2. **Install PlanetScale CLI**:
   ```bash
   brew install planetscale/tap/pscale
   ```
3. **Login**:
   ```bash
   pscale auth login
   ```
4. **Create database**:
   ```bash
   pscale database create vgvt-platform
   ```
5. **Get connection string** from PlanetScale dashboard
6. **Update `.env`** with connection string:
   ```env
   DATABASE_URL="mysql://[USERNAME]:[PASSWORD]@[HOST]/[DATABASE]?sslaccept=strict"
   ```

#### Option B: Local MySQL

1. Install MySQL locally
2. Create database:
   ```sql
   CREATE DATABASE vgvt_platform;
   ```
3. Update `.env`:
   ```env
   DATABASE_URL="mysql://root:password@localhost:3306/vgvt_platform"
   ```

### 5. Generate Prisma Client

```bash
npm run db:generate
```

### 6. Push Database Schema

```bash
npm run db:push
```

### 7. Seed Database (Optional)

```bash
npm run db:seed
```

This creates sample users and data. See [Seeding Initial Content](#-seeding-initial-content) for details.

### 8. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Environment Variables

### Required Variables

```env
# Database
DATABASE_URL="mysql://user:password@host/database?sslaccept=strict"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### Optional Variables

```env
# App URL (for API calls)
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Cloudinary (for media uploads)
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Email Service (for notifications - future)
SMTP_HOST="smtp.example.com"
SMTP_PORT="587"
SMTP_USER="your-email@example.com"
SMTP_PASSWORD="your-password"
SMTP_FROM="noreply@vgvt.org"

# Environment
NODE_ENV="development"
```

### Getting Cloudinary Credentials

1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Go to Dashboard
3. Copy:
   - Cloud Name
   - API Key
   - API Secret

---

## 👤 Creating Admin Accounts

### Method 1: Via Signup API (Recommended)

1. **Start the dev server**:
   ```bash
   npm run dev
   ```

2. **Sign up** at `/signup` with your email

3. **Get your user ID** from database or Prisma Studio:
   ```bash
   npm run db:studio
   ```

4. **Update role to ADMIN** via Admin panel (if you have another admin) or directly in database:
   ```sql
   UPDATE User SET role = 'ADMIN' WHERE email = 'your-email@example.com';
   ```

### Method 2: Via Seed Script

Edit `prisma/seed.ts` to create an admin with your email:

```typescript
const admin = await prisma.user.upsert({
  where: { email: 'your-email@example.com' },
  update: {},
  create: {
    email: 'your-email@example.com',
    name: 'Your Name',
    passwordHash: await bcrypt.hash('your-password', 10),
    role: UserRole.ADMIN,
  },
})
```

Then run:
```bash
npm run db:seed
```

### Method 3: Manual Database Insert

1. **Hash a password**:
   ```bash
   node -e "const bcrypt = require('bcryptjs'); bcrypt.hash('your-password', 10).then(h => console.log(h))"
   ```

2. **Insert into database**:
   ```sql
   INSERT INTO User (id, email, name, passwordHash, role, createdAt)
   VALUES (
     'cuid-here',
     'admin@vgvt.org',
     'Admin User',
     'hashed-password-here',
     'ADMIN',
     NOW()
   );
   ```

---

## 🌱 Seeding Initial Content

### Run Seed Script

```bash
npm run db:seed
```

### What Gets Created

The seed script (`prisma/seed.ts`) creates:

- **3 Sample Users**:
  - Admin: `admin@vgvt.org` / `admin123`
  - Organizer: `organizer@vgvt.org` / `organizer123`
  - Contributor: `contributor@vgvt.org` / `contributor123`

- **1 Sample Event**: Sciencebition 2024

- **1 Sample School**: Vivekananda School

- **1 Sample Registration**: Contributor registered for event

### Customizing Seed Data

Edit `prisma/seed.ts` to customize:
- User emails and passwords
- Event details
- School information

**⚠️ Important**: Change default passwords in production!

---

## 💻 Development Workflow

### Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npm run db:generate  # Generate Prisma Client
npm run db:push      # Push schema to database
npm run db:migrate   # Create migration
npm run db:studio    # Open Prisma Studio (GUI)
npm run db:seed      # Seed database
```

### Common Tasks

**View Database:**
```bash
npm run db:studio
```

**Reset Database** (development only):
```bash
# Delete all data and re-seed
npm run db:push -- --force-reset
npm run db:seed
```

**Check Environment Variables:**
```bash
# Verify .env file exists and has required variables
cat .env | grep -E "DATABASE_URL|NEXTAUTH"
```

---

## 🚀 Deployment to Vercel

### Prerequisites

- Vercel account ([Sign up](https://vercel.com))
- GitHub repository (or GitLab/Bitbucket)
- PlanetScale database (production)
- Cloudinary account (for media)

### Step-by-Step Deployment

#### 1. Prepare Repository

Ensure your code is pushed to GitHub:
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

#### 2. Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js

#### 3. Configure Environment Variables

In Vercel project settings → Environment Variables, add:

**Required:**
```
DATABASE_URL=mysql://...
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=your-secret-key
```

**Optional:**
```
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

#### 4. Configure Build Settings

Vercel should auto-detect, but verify:
- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

#### 5. Deploy

Click "Deploy" and wait for build to complete.

#### 6. Post-Deployment

1. **Update NEXTAUTH_URL** to your production domain
2. **Push database schema**:
   ```bash
   npm run db:push
   ```
3. **Seed initial data** (if needed):
   ```bash
   npm run db:seed
   ```
4. **Create admin account** (see [Creating Admin Accounts](#-creating-admin-accounts))

#### 7. Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Update `NEXTAUTH_URL` to custom domain

### Using deploy.sh Script

For automated deployment checks:

```bash
chmod +x deploy.sh
./deploy.sh
```

The script will:
- ✅ Check Node.js version
- ✅ Verify environment variables
- ✅ Run linting
- ✅ Build project
- ✅ Check build success
- ✅ Optionally deploy to Vercel

---

## 🐛 Troubleshooting

### Database Connection Issues

**Error**: `Can't reach database server`

**Solutions**:
- Verify `DATABASE_URL` format includes `?sslaccept=strict`
- Check PlanetScale branch is active
- Ensure database exists
- Try connecting via CLI: `pscale connect vgvt-platform main --port 3309`

### Prisma Client Errors

**Error**: `Cannot find module '@prisma/client'`

**Solution**:
```bash
npm run db:generate
```

### NextAuth Errors

**Error**: `NEXTAUTH_SECRET is missing`

**Solution**:
- Add `NEXTAUTH_SECRET` to `.env`
- Generate with: `openssl rand -base64 32`
- Restart dev server

### Cloudinary Upload Fails

**Error**: `Cloudinary not configured`

**Solution**:
- Add Cloudinary credentials to `.env`
- Verify credentials in Cloudinary dashboard
- Restart dev server

### Build Fails on Vercel

**Common Causes**:
- Missing environment variables
- TypeScript errors
- Missing dependencies

**Solution**:
- Check build logs in Vercel dashboard
- Run `npm run build` locally to catch errors
- Ensure all environment variables are set in Vercel

---

## 📁 Project Structure

```
/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/         # Authentication
│   │   ├── events/       # Events CRUD
│   │   └── media/        # Media upload
│   ├── admin/            # Admin pages
│   ├── dashboard/        # User dashboard
│   ├── (public pages)    # Home, About, Gallery, etc.
│   └── layout.tsx        # Root layout
├── components/           # React components
├── lib/                  # Utilities
│   ├── auth.ts          # NextAuth config
│   ├── db.ts            # Prisma client
│   └── auth-helpers.ts  # Auth utilities
├── prisma/              # Database
│   ├── schema.prisma    # Database schema
│   └── seed.ts         # Seed script
├── content/             # Content files (JSON)
├── styles/              # Design system
└── public/              # Static assets
```

---

## 📚 Additional Resources

- **Database Migration**: See `prisma/migrations/PLANETSCALE_MIGRATION.md`
- **Events API**: See `EVENTS_API_DOCUMENTATION.md`
- **Media Upload**: See `MEDIA_UPLOAD_DOCUMENTATION.md`
- **Authentication**: See `AUTH_IMPLEMENTATION.md`
- **Design System**: See `styles/design-system.md`

---

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

## 📄 License

Private project for Vignana Gnana Vikasa Trust®

---

## 🆘 Support

For issues or questions:
- Check documentation files in project root
- Review troubleshooting section above
- Check Vercel/PlanetScale/Cloudinary documentation

---

**Built with ❤️ for Vignana Gnana Vikasa Trust®**
