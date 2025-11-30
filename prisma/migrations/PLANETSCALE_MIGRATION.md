# PlanetScale Migration Plan for VGVT

This guide walks you through setting up and migrating the VGVT database to PlanetScale.

## Prerequisites

1. **PlanetScale Account**: Sign up at [planetscale.com](https://planetscale.com)
2. **PlanetScale CLI**: Install the CLI tool
3. **Node.js**: Version 18+ installed
4. **Prisma**: Already configured in project

## Step 1: Install PlanetScale CLI

```bash
# macOS
brew install planetscale/tap/pscale

# Or download from: https://github.com/planetscale/cli/releases
```

Verify installation:
```bash
pscale --version
```

## Step 2: Authenticate with PlanetScale

```bash
pscale auth login
```

This will open your browser to authenticate.

## Step 3: Create PlanetScale Database

### Option A: Using CLI

```bash
# Create a new database
pscale database create vgvt-platform

# Create a development branch
pscale branch create vgvt-platform main
```

### Option B: Using Dashboard

1. Go to [PlanetScale Dashboard](https://app.planetscale.com)
2. Click "Create database"
3. Name: `vgvt-platform`
4. Region: Choose closest to your users
5. Click "Create database"

## Step 4: Get Connection String

### Using CLI

```bash
# Get connection string for main branch
pscale connect vgvt-platform main --port 3309
```

### Using Dashboard

1. Go to your database
2. Click "Connect"
3. Select "Prisma" from the dropdown
4. Copy the connection string

The connection string format:
```
mysql://[USERNAME]:[PASSWORD]@[HOST]/[DATABASE]?sslaccept=strict
```

## Step 5: Update Environment Variables

Create/update `.env` file:

```env
DATABASE_URL="mysql://[USERNAME]:[PASSWORD]@[HOST]/[DATABASE]?sslaccept=strict"
```

**Important**: PlanetScale requires `relationMode = "prisma"` in schema.prisma (already configured).

## Step 6: Generate Prisma Client

```bash
npm install @prisma/client
npx prisma generate
```

## Step 7: Push Schema to PlanetScale

### For Development (Non-Production Branch)

```bash
# Push schema to PlanetScale
npx prisma db push
```

This will:
- Create all tables
- Set up indexes
- Configure relations

### For Production (Using Migrations)

PlanetScale uses **branch-based migrations**:

```bash
# 1. Create a new branch for your changes
pscale branch create vgvt-platform feature-add-tables

# 2. Connect to the branch
pscale connect vgvt-platform feature-add-tables --port 3309

# 3. Update DATABASE_URL in .env to point to branch

# 4. Create migration
npx prisma migrate dev --name init

# 5. Deploy branch to main (creates deploy request)
pscale deploy-request create vgvt-platform feature-add-tables

# 6. Review and approve in dashboard, or:
pscale deploy-request deploy vgvt-platform [DEPLOY_REQUEST_NUMBER]

# 7. Merge branch
pscale branch delete vgvt-platform feature-add-tables
```

## Step 8: Verify Migration

```bash
# Open Prisma Studio
npx prisma studio
```

Or query directly:
```bash
pscale shell vgvt-platform main
```

## Step 9: Seed Database (Optional)

Create seed data:

```bash
# Run seed script
npm run db:seed
```

## Branching Strategy

PlanetScale uses **branching** instead of traditional migrations:

### Development Workflow

1. **Create feature branch**:
   ```bash
   pscale branch create vgvt-platform add-user-roles
   ```

2. **Connect to branch**:
   ```bash
   pscale connect vgvt-platform add-user-roles --port 3309
   ```

3. **Update schema and push**:
   ```bash
   npx prisma db push
   ```

4. **Test changes**

5. **Create deploy request**:
   ```bash
   pscale deploy-request create vgvt-platform add-user-roles
   ```

6. **Review and deploy** (in dashboard or CLI)

7. **Delete branch**:
   ```bash
   pscale branch delete vgvt-platform add-user-roles
   ```

### Production Workflow

1. Always work on a branch (never directly on `main`)
2. Test thoroughly on branch
3. Create deploy request
4. Review schema changes
5. Deploy during maintenance window
6. Monitor for issues
7. Delete branch after successful deployment

## Important Notes

### Relation Mode

PlanetScale requires `relationMode = "prisma"` in schema.prisma because:
- PlanetScale doesn't support foreign key constraints
- Prisma handles relations in application layer
- This is already configured in the schema

### Limitations

- **No foreign keys**: Relations are handled by Prisma
- **No transactions across regions**: Single-region only
- **Branch-based workflow**: Different from traditional migrations

### Best Practices

1. **Always use branches** for schema changes
2. **Test on branches** before deploying to main
3. **Use deploy requests** for production changes
4. **Monitor connection limits** (free tier: 1 connection)
5. **Use connection pooling** in production (Prisma does this automatically)

## Troubleshooting

### Connection Issues

```bash
# Test connection
pscale connect vgvt-platform main --port 3309

# Check connection string format
# Should include: ?sslaccept=strict
```

### Schema Push Fails

```bash
# Reset database (development only!)
npx prisma migrate reset

# Or manually drop tables in PlanetScale shell
pscale shell vgvt-platform main
```

### Prisma Client Out of Sync

```bash
# Regenerate client
npx prisma generate

# Restart your dev server
```

## Production Checklist

Before deploying to production:

- [ ] All migrations tested on branch
- [ ] Deploy request created and reviewed
- [ ] Backup strategy in place
- [ ] Connection pooling configured
- [ ] Environment variables set
- [ ] Prisma client regenerated
- [ ] Application tested with production connection

## Resources

- [PlanetScale Docs](https://docs.planetscale.com)
- [Prisma + PlanetScale Guide](https://www.prisma.io/docs/guides/deployment/deployment-guides/deploying-to-planetscale)
- [PlanetScale CLI Docs](https://github.com/planetscale/cli)

## Quick Reference Commands

```bash
# Create database
pscale database create vgvt-platform

# Create branch
pscale branch create vgvt-platform [branch-name]

# Connect to branch
pscale connect vgvt-platform [branch-name] --port 3309

# List branches
pscale branch list vgvt-platform

# Create deploy request
pscale deploy-request create vgvt-platform [branch-name]

# Deploy request
pscale deploy-request deploy vgvt-platform [request-number]

# Delete branch
pscale branch delete vgvt-platform [branch-name]

# Open shell
pscale shell vgvt-platform main
```

