# Media Upload System Documentation

Complete media upload system with Cloudinary integration and admin approval workflow.

## Features

✅ **Cloudinary Integration**
- Automatic image upload to Cloudinary
- Image optimization (auto quality, format)
- Organized folder structure (`vgvt/media`)

✅ **Default Visibility**
- All uploaded media saved with `visible=false`
- Requires admin approval to be visible

✅ **Admin Management**
- Toggle media visibility
- View all media grouped by year/event
- Statistics (visible/hidden/total)

✅ **Public Gallery**
- Shows only `visible=true` media
- Grouped by year and event
- Server-side rendered

## API Endpoints

### POST /api/media/upload
Upload an image file

**Authentication:** Required

**Request:**
- `file`: Image file (FormData)
- `caption`: Optional caption (string)
- `eventId`: Optional event association (string)

**File Requirements:**
- Types: JPEG, PNG, GIF, WebP
- Max size: 10MB

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "media-id",
    "url": "https://res.cloudinary.com/...",
    "caption": "Image caption",
    "visible": false,
    "eventId": "event-id",
    "uploadedBy": { ... }
  },
  "message": "Media uploaded successfully. It will be visible after admin approval."
}
```

**Error Responses:**
- `400`: Invalid file type or size
- `401`: Unauthorized
- `404`: Event not found (if eventId provided)
- `500`: Cloudinary not configured or upload failed

---

### GET /api/media
Get all media (filtered by visibility)

**Query Parameters:**
- `visible`: Filter by visibility (true/false)
- `eventId`: Filter by event
- `year`: Filter by year (through event)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "media-id",
      "url": "https://...",
      "caption": "...",
      "visible": true,
      "eventId": "event-id",
      "event": { ... },
      "uploadedBy": { ... }
    }
  ]
}
```

**Access:**
- Public users: Only see visible media
- Authenticated users: Can filter by visibility

---

### PATCH /api/media/[id]/toggle
Toggle media visibility (Admin only)

**Authentication:** Required (Admin)

**Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Media made visible" // or "Media hidden"
}
```

---

## Frontend Pages

### Upload Page
**GET /dashboard/media/upload**
- File upload form
- Image preview
- Optional caption
- Optional event association
- Accessible to all authenticated users

### Admin Media Management
**GET /admin/media**
- View all media (visible and hidden)
- Grouped by year and event
- Toggle visibility buttons
- Statistics display
- Admin only

### Public Gallery
**GET /gallery**
- Shows only visible media
- Grouped by year and event
- Server-side rendered
- Public access

---

## Cloudinary Setup

### 1. Create Cloudinary Account
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Get credentials from dashboard:
   - Cloud Name
   - API Key
   - API Secret

### 2. Configure Environment Variables

Add to `.env`:
```env
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 3. Install Cloudinary SDK

```bash
npm install cloudinary
```

### 4. Test Upload

Upload an image via `/dashboard/media/upload` to verify configuration.

---

## Workflow

1. **User Uploads Media**
   - User goes to `/dashboard/media/upload`
   - Selects image file
   - Optionally adds caption and associates with event
   - Submits form

2. **System Processing**
   - Validates file type and size
   - Uploads to Cloudinary
   - Saves to database with `visible=false`
   - Returns success message

3. **Admin Approval**
   - Admin goes to `/admin/media`
   - Views all media grouped by year/event
   - Toggles visibility for approved media

4. **Public Display**
   - Visible media appears in `/gallery`
   - Grouped by year and event
   - Public users can view

---

## Database Schema

Media model:
- `id`: String (cuid)
- `url`: String (Cloudinary URL)
- `caption`: String? (optional)
- `visible`: Boolean (default: false)
- `eventId`: String? (optional, relation to Event)
- `uploadedById`: String (relation to User)
- `createdAt`: DateTime

Indexes on: `eventId`, `visible`, `uploadedById`

---

## Error Handling

### Cloudinary Not Configured
If Cloudinary credentials are missing, upload will fail with:
```json
{
  "success": false,
  "error": "Cloudinary not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in environment variables."
}
```

### Invalid File Type
```json
{
  "success": false,
  "error": "Invalid file type. Only images (JPEG, PNG, GIF, WebP) are allowed."
}
```

### File Size Exceeded
```json
{
  "success": false,
  "error": "File size exceeds 10MB limit"
}
```

---

## Usage Examples

### Upload Media (Frontend)
```typescript
const formData = new FormData()
formData.append('file', file)
formData.append('caption', 'Event photo')
formData.append('eventId', eventId)

const response = await fetch('/api/media/upload', {
  method: 'POST',
  body: formData,
})
```

### Toggle Visibility (Admin)
```typescript
const response = await fetch(`/api/media/${mediaId}/toggle`, {
  method: 'PATCH',
})
```

### Get Visible Media
```typescript
const response = await fetch('/api/media?visible=true')
const data = await response.json()
```

---

## Security Features

- ✅ File type validation
- ✅ File size limits (10MB)
- ✅ Authentication required for uploads
- ✅ Admin-only visibility toggle
- ✅ Public users only see approved media
- ✅ Cloudinary secure URLs

---

## Next Steps

- [ ] Add bulk upload support
- [ ] Add image editing (crop, resize)
- [ ] Add video support
- [ ] Add media deletion
- [ ] Add media metadata (tags, categories)
- [ ] Add download functionality

