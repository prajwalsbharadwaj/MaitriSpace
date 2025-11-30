# Logo Implementation - maitriSpace

## ✅ Completed

### 1. SAAS Logo (maitriSpace)
- **Location**: `public/logos/maitriSpace-logo.png`
- **Usage**: Displayed in main Navbar component
- **File**: `components/Navbar.tsx` - Shows maitriSpace logo on all pages

### 2. Tenant Logo Upload
- **API Endpoint**: `/api/organizations/[id]/logo` (POST)
- **Settings Page**: `/[tenant]/dashboard/settings`
- **Storage**: Logo URL stored in `TenantConfig.logoUrl`
- **Features**:
  - Upload logo via file input
  - Preview before upload
  - Base64 encoding (can be upgraded to Cloudinary)
  - Only ADMIN and OWNER can upload

### 3. Tenant Logo Display
- **Public Pages**: `/[tenant]/public` - Shows tenant logo in hero section
- **Conditional**: Only displays if tenant has uploaded a logo

## 📁 File Structure

```
public/
  logos/
    maitriSpace-logo.png  # SAAS logo

app/
  [tenant]/
    dashboard/
      settings/
        page.tsx  # Tenant settings with logo upload

api/
  organizations/
    [id]/
      logo/
        route.ts  # Logo upload API
      config/
        route.ts  # Config management API
```

## 🔧 API Endpoints

### POST `/api/organizations/[id]/logo`
Upload tenant logo
- **Auth**: Required (ADMIN or OWNER)
- **Body**: `{ logoUrl: string }` (base64 or URL)
- **Response**: `{ success: true, data: { logoUrl } }`

### GET `/api/organizations/[id]/config`
Get tenant configuration
- **Auth**: Required (ADMIN or OWNER)
- **Response**: Full tenant config including logoUrl

### PATCH `/api/organizations/[id]/config`
Update tenant configuration
- **Auth**: Required (ADMIN or OWNER)
- **Body**: Partial config object
- **Response**: Updated config

## 🎨 Usage

### SAAS Logo (maitriSpace)
The maitriSpace logo appears in:
- Main navigation bar (all pages)
- Login page (via Navbar)
- Public pages

### Tenant Logo
Tenant logos appear in:
- Tenant public homepage (`/[tenant]/public`)
- Hero section (if uploaded)
- Can be accessed via settings page

## 📝 Settings Page Features

The settings page (`/[tenant]/dashboard/settings`) includes:
1. **Logo Upload**
   - File picker for image upload
   - Preview of current/selected logo
   - Upload button

2. **Branding**
   - Primary color picker
   - Secondary color picker

3. **Limits & Quotas**
   - Max events per year
   - Max sessions per event
   - Max media per event

4. **Feature Flags**
   - Auto-approve media
   - Auto-approve events
   - Enable registrations
   - Enable volunteers
   - Enable schools
   - Enable analytics

## 🚀 Future Enhancements

1. **Cloudinary Integration**
   - Replace base64 with Cloudinary upload
   - Automatic image optimization
   - CDN delivery

2. **Logo Validation**
   - File size limits
   - Image format validation
   - Aspect ratio recommendations

3. **Favicon Support**
   - Allow tenants to upload favicon
   - Auto-generate from logo

4. **Logo Positioning**
   - Allow tenants to choose logo position
   - Header vs hero section

## 🔐 Security

- Only ADMIN and OWNER roles can upload logos
- Tenant isolation enforced (users can only update their own tenant)
- Logo URLs validated before saving

