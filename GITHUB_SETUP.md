# 📦 GitHub Repository Setup Guide

## Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Repository details:
   - **Name**: `maitriSpace` (or your preferred name)
   - **Description**: "Multi-tenant SaaS platform for NGOs"
   - **Visibility**: Private (recommended) or Public
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
4. Click **"Create repository"**

## Step 2: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/maitriSpace.git

# Or if using SSH:
git remote add origin git@github.com:YOUR_USERNAME/maitriSpace.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 3: Verify Upload

1. Go to your GitHub repository page
2. You should see all your files
3. Check that:
   - ✅ `package.json` is present
   - ✅ `prisma/schema.prisma` is present
   - ✅ `README.md` is present
   - ✅ All components are present
   - ✅ `.gitignore` is present

## Step 4: Set Up GitHub Actions (Optional)

Create `.github/workflows/ci.yml` for automated testing:

```yaml
name: CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Generate Prisma Client
      run: npm run db:generate
    
    - name: Build
      run: npm run build
      env:
        DATABASE_URL: ${{ secrets.DATABASE_URL }}
        NEXTAUTH_SECRET: ${{ secrets.NEXTAUTH_SECRET }}
```

## Step 5: Environment Variables (GitHub Secrets)

For CI/CD or deployment, add secrets in GitHub:

1. Go to repository → **Settings** → **Secrets and variables** → **Actions**
2. Add these secrets:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`
   - `CLOUDINARY_CLOUD_NAME` (optional)
   - `CLOUDINARY_API_KEY` (optional)
   - `CLOUDINARY_API_SECRET` (optional)

## Step 6: Branch Protection (Recommended)

1. Go to **Settings** → **Branches**
2. Add rule for `main` branch:
   - ✅ Require pull request reviews
   - ✅ Require status checks to pass
   - ✅ Require branches to be up to date

## Step 7: Repository Settings

### Recommended Settings:
- ✅ **Issues**: Enable
- ✅ **Projects**: Enable (for task tracking)
- ✅ **Wiki**: Optional
- ✅ **Discussions**: Optional

### Security:
- ✅ Enable **Dependency alerts**
- ✅ Enable **Dependabot security updates**

## Step 8: Deploy to Vercel (Optional)

1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Add environment variables
4. Deploy

Vercel will automatically:
- Build your Next.js app
- Deploy on every push to main
- Provide preview deployments for PRs

## 📝 Commit Message Convention

Use clear commit messages:

```
feat: Add mobile gesture components
fix: Fix database connection error handling
docs: Update README with setup instructions
refactor: Improve tenant isolation in API routes
style: Update landing page design
test: Add tests for mobile components
```

## 🔒 Security Notes

**IMPORTANT**: Never commit:
- `.env` files
- API keys
- Database passwords
- Private keys

These should be in `.gitignore` (already configured).

## 📋 Quick Commands Reference

```bash
# Check status
git status

# Add all changes
git add .

# Commit
git commit -m "Your commit message"

# Push to GitHub
git push origin main

# Pull latest changes
git pull origin main

# Create new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main
```

## ✅ Verification Checklist

After setup, verify:
- [ ] Repository is created on GitHub
- [ ] All files are pushed
- [ ] README.md displays correctly
- [ ] .gitignore is working (no .env files committed)
- [ ] Branch protection is set (if needed)
- [ ] Environment variables are set in GitHub Secrets (if using CI/CD)

## 🎉 You're Done!

Your MaitriSpace project is now on GitHub and ready for:
- Collaboration
- Version control
- CI/CD
- Deployment
- Issue tracking

