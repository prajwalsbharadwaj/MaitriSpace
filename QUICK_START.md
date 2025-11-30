# ⚡ Quick Start Guide - Get Running in 5 Minutes

Follow these steps to get your VGVT platform running:

## 🎯 Step-by-Step Setup

### 1. Install Dependencies (1 min)
```bash
npm install
```

### 2. Set Up Environment (2 min)

Create `.env` file:
```bash
cp env.template .env
```

**Minimum required in `.env`:**
```env
DATABASE_URL="mysql://user:pass@host/db?sslaccept=strict"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="$(openssl rand -base64 32)"
```

**Get DATABASE_URL:**
- Sign up at [planetscale.com](https://planetscale.com)
- Create database `vgvt-platform`
- Copy connection string from dashboard
- Paste into `.env`

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### 3. Initialize Database (1 min)
```bash
npm run db:generate
npm run db:push
```

### 4. Create Admin Account (1 min)

**Option A: Use seed script**
```bash
# Edit prisma/seed.ts - change admin email to yours
npm run db:seed
# Login with: admin@vgvt.org / admin123
```

**Option B: Sign up then promote**
```bash
npm run dev
# Go to http://localhost:3000/signup
# Create account
# Open Prisma Studio: npm run db:studio
# Change your user role to ADMIN
```

### 5. Start Server
```bash
npm run dev
```

Visit: **http://localhost:3000**

---

## ✅ Verify It Works

1. **Homepage** → Should load
2. **Login** → `/login` → Sign in
3. **Dashboard** → `/dashboard` → Should see your account
4. **Admin** → `/admin` → Should see user management (if ADMIN)

---

## 🚨 Common Issues

**"Can't reach database"**
→ Check DATABASE_URL in `.env`

**"NEXTAUTH_SECRET missing"**
→ Add it to `.env` and restart

**Build fails**
→ Run `npm run db:generate` first

---

## 📚 Next Steps

- Create events: `/dashboard/events/create`
- Upload media: `/dashboard/media/upload`
- Manage media: `/admin/media`

See `GETTING_STARTED.md` for detailed guide.

