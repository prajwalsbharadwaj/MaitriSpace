#!/bin/bash

# VGVT Platform Deployment Script
# Checks environment, builds project, and optionally deploys to Vercel

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 VGVT Platform Deployment Script${NC}\n"

# Function to print status
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# 1. Check Node.js version
echo "1. Checking Node.js version..."
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    print_error "Node.js 18+ required. Current: $(node -v)"
    exit 1
fi
print_status "Node.js version: $(node -v)"

# 2. Check if .env file exists
echo -e "\n2. Checking environment variables..."
if [ ! -f .env ]; then
    print_error ".env file not found!"
    print_info "Copy env.template to .env and fill in required variables"
    exit 1
fi
print_status ".env file exists"

# 3. Check required environment variables
echo -e "\n3. Verifying required environment variables..."
REQUIRED_VARS=("DATABASE_URL" "NEXTAUTH_URL" "NEXTAUTH_SECRET")
MISSING_VARS=()

for var in "${REQUIRED_VARS[@]}"; do
    if ! grep -q "^${var}=" .env || grep -q "^${var}=$" .env || grep -q "^${var}=\"\"$" .env; then
        MISSING_VARS+=("$var")
    fi
done

if [ ${#MISSING_VARS[@]} -gt 0 ]; then
    print_error "Missing or empty required environment variables:"
    for var in "${MISSING_VARS[@]}"; do
        echo "  - $var"
    done
    exit 1
fi
print_status "All required environment variables are set"

# 4. Check optional but recommended variables
echo -e "\n4. Checking optional environment variables..."
OPTIONAL_VARS=("CLOUDINARY_CLOUD_NAME" "CLOUDINARY_API_KEY" "CLOUDINARY_API_SECRET")
MISSING_OPTIONAL=()

for var in "${OPTIONAL_VARS[@]}"; do
    if ! grep -q "^${var}=" .env || grep -q "^${var}=$" .env || grep -q "^${var}=\"\"$" .env; then
        MISSING_OPTIONAL+=("$var")
    fi
done

if [ ${#MISSING_OPTIONAL[@]} -gt 0 ]; then
    print_warning "Cloudinary not configured (media uploads will fail)"
    print_info "Add CLOUDINARY_* variables to .env for media uploads"
else
    print_status "Cloudinary is configured"
fi

# 5. Check if node_modules exists
echo -e "\n5. Checking dependencies..."
if [ ! -d "node_modules" ]; then
    print_info "Installing dependencies..."
    npm install
    print_status "Dependencies installed"
else
    print_status "Dependencies found"
fi

# 6. Generate Prisma Client
echo -e "\n6. Generating Prisma Client..."
if npm run db:generate > /dev/null 2>&1; then
    print_status "Prisma Client generated"
else
    print_error "Failed to generate Prisma Client"
    exit 1
fi

# 7. Run linting
echo -e "\n7. Running linter..."
if npm run lint > /dev/null 2>&1; then
    print_status "Linting passed"
else
    print_warning "Linting found issues (continuing anyway)"
fi

# 8. Build project
echo -e "\n8. Building project..."
if npm run build; then
    print_status "Build successful"
else
    print_error "Build failed"
    exit 1
fi

# 9. Check build output
echo -e "\n9. Verifying build output..."
if [ -d ".next" ]; then
    print_status "Build output found"
else
    print_error "Build output not found"
    exit 1
fi

# 10. Summary
echo -e "\n${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}✅ All checks passed! Ready for deployment.${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}\n"

# 11. Optional: Deploy to Vercel
read -p "Deploy to Vercel? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    if command -v vercel &> /dev/null; then
        echo -e "\n10. Deploying to Vercel..."
        vercel --prod
        print_status "Deployment complete!"
    else
        print_error "Vercel CLI not installed"
        print_info "Install with: npm i -g vercel"
        print_info "Or deploy via Vercel dashboard"
    fi
else
    print_info "Skipping Vercel deployment"
    print_info "To deploy manually:"
    echo "  1. Push code to GitHub"
    echo "  2. Connect repository to Vercel"
    echo "  3. Add environment variables in Vercel dashboard"
    echo "  4. Deploy"
fi

echo -e "\n${GREEN}✨ Done!${NC}"

