# MaitriSpace - Deployment Guide

## 🚀 Production Deployment

### Prerequisites
- Node.js 20+
- MySQL database (PlanetScale, AWS RDS, or self-hosted)
- Environment variables configured

### Environment Setup

Create `.env.production`:
```env
DATABASE_URL="mysql://user:password@host:port/database?sslaccept=strict"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="https://your-domain.com"
NODE_ENV="production"
```

### Build Steps

```bash
# Install dependencies
npm ci

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate deploy

# Build application
npm run build

# Start production server
npm start
```

## 🌐 Deployment Platforms

### Vercel (Recommended)

1. **Connect Repository:**
   - Import from GitHub
   - Auto-detects Next.js

2. **Environment Variables:**
   - Add `DATABASE_URL`
   - Add `NEXTAUTH_SECRET`
   - Add `NEXTAUTH_URL`

3. **Build Settings:**
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`

4. **Database:**
   - Use PlanetScale (free tier available)
   - Or connect existing MySQL

### Other Platforms

**Railway:**
- Connect GitHub repo
- Add environment variables
- Deploy automatically

**AWS/DigitalOcean:**
- Use Docker or PM2
- Set up reverse proxy (Nginx)
- Configure SSL certificates

## 🔐 Security Checklist

- [ ] `NEXTAUTH_SECRET` is strong (32+ characters)
- [ ] Database uses SSL connection
- [ ] Environment variables secured
- [ ] HTTPS enabled
- [ ] CORS configured (if needed)
- [ ] Rate limiting enabled (recommended)

## 📊 Database Setup

### PlanetScale

1. Create database
2. Get connection string
3. Add to `DATABASE_URL`
4. Run migrations: `npx prisma migrate deploy`

### Self-Hosted MySQL

1. Create database
2. Configure SSL (required for production)
3. Update connection string
4. Run migrations

## 🔄 Updates & Maintenance

### Updating Application

```bash
# Pull latest code
git pull

# Install new dependencies
npm install

# Run migrations (if schema changed)
npx prisma migrate deploy

# Rebuild
npm run build

# Restart server
pm2 restart maitrispace
# or
systemctl restart maitrispace
```

### Database Migrations

```bash
# Create migration
npx prisma migrate dev --name migration-name

# Apply in production
npx prisma migrate deploy
```

### Seeding Production

```bash
# Seed initial data (use with caution)
npm run db:seed
```

## 📈 Monitoring

### Recommended Tools
- **Vercel Analytics** - Built-in for Vercel
- **Sentry** - Error tracking
- **PlanetScale Insights** - Database monitoring

### Health Checks

```bash
# Check API health
curl https://your-domain.com/api/health

# Check database connection
npx prisma db pull
```

## 🐛 Troubleshooting

### Build Fails
- Check Node.js version (20+)
- Verify all environment variables
- Check Prisma client generated

### Database Connection Issues
- Verify `DATABASE_URL` format
- Check SSL configuration
- Verify network access

### Runtime Errors
- Check logs for specific errors
- Verify environment variables
- Check database migrations applied

## 📝 Post-Deployment

1. **Verify:**
   - Landing page loads
   - Login works
   - Onboarding works
   - Tenant dashboard loads

2. **Test:**
   - Create test organization
   - Create test event
   - Upload test media
   - Verify tenant isolation

3. **Monitor:**
   - Error rates
   - Response times
   - Database performance

## 🔄 Rollback

If issues occur:
1. Revert to previous deployment
2. Check database migrations
3. Verify environment variables
4. Review error logs

