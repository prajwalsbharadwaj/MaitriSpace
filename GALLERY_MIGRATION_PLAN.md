# Gallery Migration Plan: External Links vs Rehosting

## Overview
The VGVT gallery contains 12 albums with external links to Google Photos/goo.gl. This document outlines two approaches for handling these images in the new platform.

---

## Option A: Keep External Links (Quick & Simple)

### Pros
- ✅ **Zero migration effort** - No downloading/uploading required
- ✅ **No storage costs** - Images remain on Google Photos
- ✅ **Immediate implementation** - Just embed the links
- ✅ **Preserves original organization** - Maintains existing album structure

### Cons
- ❌ **Dependency on Google Photos** - If albums are deleted/moved, links break
- ❌ **No control over images** - Can't optimize, resize, or manage
- ❌ **Potential link rot** - goo.gl links may expire or become unavailable
- ❌ **Performance** - External loading may be slower
- ❌ **SEO impact** - External images don't benefit site SEO

### Implementation
1. Extract all Google Photos/goo.gl URLs from the Gallery page
2. Update `content/gallery.json` with actual `externalUrl` values
3. In the new platform, create gallery components that:
   - Display album thumbnails
   - Link to external Google Photos albums (opens in new tab)
   - Show "View on Google Photos" badge

### Code Example
```tsx
// Gallery component
<a 
  href={album.externalUrl} 
  target="_blank" 
  rel="noopener noreferrer"
  className="gallery-album-link"
>
  <img src={album.thumbnailUrl || '/placeholder.jpg'} />
  <span>View on Google Photos →</span>
</a>
```

---

## Option B: Rehost Images on Cloudinary (Recommended for Long-term)

### Pros
- ✅ **Full control** - Own and manage all images
- ✅ **Performance** - Optimized delivery via CDN
- ✅ **SEO benefits** - Images indexed with your site
- ✅ **Reliability** - No dependency on external services
- ✅ **Optimization** - Automatic resizing, compression, formats
- ✅ **Analytics** - Track image views and usage

### Cons
- ❌ **Migration effort** - Requires downloading and uploading
- ❌ **Storage costs** - Cloudinary free tier: 25GB storage, 25GB bandwidth/month
- ❌ **Time investment** - Several hours for 12 albums

---

## Option B: Step-by-Step Migration Plan

### Phase 1: Preparation

#### 1.1 Set Up Cloudinary Account
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Get API credentials:
   - Cloud Name
   - API Key
   - API Secret
3. Add to `.env.local`:
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

#### 1.2 Extract All Gallery URLs
1. Visit the Gallery page on vgvt.wordpress.com
2. For each album, copy the Google Photos/goo.gl link
3. Update `content/gallery.json` with actual URLs
4. Create a mapping file: `content/gallery-urls.json`

### Phase 2: Download Images

#### 2.1 Manual Download (Small Scale - 12 albums)
**For each album:**
1. Click the Google Photos link
2. Open the album in Google Photos
3. Click "Select all" or manually select images
4. Click "Download" (or use Google Takeout for bulk)
5. Save to organized folder structure:
   ```
   downloads/
   ├── sciencebition-2018-19-magadi/
   │   ├── image1.jpg
   │   ├── image2.jpg
   │   └── ...
   ├── chemistry-workshop-vivekananda-2019/
   └── ...
   ```

#### 2.2 Automated Download (Optional - for large albums)
Create a script using `gallery-dl` or `google-photos-api`:

```bash
# Install gallery-dl
pip install gallery-dl

# Download from Google Photos album
gallery-dl "https://photos.app.goo.gl/ALBUM_ID"
```

**Note:** Google Photos API requires authentication and may have rate limits.

### Phase 3: Upload to Cloudinary

#### 3.1 Install Cloudinary SDK
```bash
npm install cloudinary
```

#### 3.2 Create Upload Script
Create `scripts/upload-gallery.ts`:

```typescript
import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs'
import path from 'path'
import galleryData from '../content/gallery.json'

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

async function uploadAlbum(albumId: string, albumTitle: string, folderPath: string) {
  const files = fs.readdirSync(folderPath)
  const imageFiles = files.filter(f => 
    /\.(jpg|jpeg|png|gif|webp)$/i.test(f)
  )

  const uploadedUrls: string[] = []

  for (const file of imageFiles) {
    const filePath = path.join(folderPath, file)
    
    try {
      const result = await cloudinary.uploader.upload(filePath, {
        folder: `vgvt/gallery/${albumId}`,
        public_id: path.parse(file).name,
        resource_type: 'image',
        transformation: [
          { quality: 'auto', fetch_format: 'auto' }
        ]
      })
      
      uploadedUrls.push(result.secure_url)
      console.log(`✅ Uploaded: ${file}`)
    } catch (error) {
      console.error(`❌ Failed to upload ${file}:`, error)
    }
  }

  return uploadedUrls
}

async function migrateAllAlbums() {
  for (const album of galleryData.albums) {
    const folderPath = path.join(process.cwd(), 'downloads', album.id)
    
    if (!fs.existsSync(folderPath)) {
      console.log(`⚠️  Folder not found: ${folderPath}`)
      continue
    }

    console.log(`\n📤 Uploading album: ${album.title}`)
    const urls = await uploadAlbum(album.id, album.title, folderPath)
    
    // Update gallery.json with Cloudinary URLs
    album.externalUrl = urls[0] // First image as thumbnail
    album.thumbnailUrl = cloudinary.url(`vgvt/gallery/${album.id}/${path.parse(urls[0]).name}`, {
      transformation: [
        { width: 400, height: 300, crop: 'fill', quality: 'auto' }
      ]
    })
    
    console.log(`✅ Completed: ${album.title} (${urls.length} images)`)
  }
}

migrateAllAlbums()
```

#### 3.3 Run Upload Script
```bash
# Set environment variables
export CLOUDINARY_CLOUD_NAME=your_cloud_name
export CLOUDINARY_API_KEY=your_api_key
export CLOUDINARY_API_SECRET=your_api_secret

# Run script
npm run upload-gallery
# or
tsx scripts/upload-gallery.ts
```

### Phase 4: Update Gallery Data

#### 4.1 Update gallery.json Structure
After upload, update each album entry:

```json
{
  "id": "sciencebition-2018-19-magadi",
  "title": "Sciencebition 2018-19 @ Magadi",
  "year": "2018-2019",
  "externalUrl": "https://res.cloudinary.com/your-cloud/image/upload/vgvt/gallery/sciencebition-2018-19-magadi/",
  "thumbnailUrl": "https://res.cloudinary.com/your-cloud/image/upload/w_400,h_300,c_fill,q_auto/vgvt/gallery/sciencebition-2018-19-magadi/image1.jpg",
  "imageCount": 45,
  "cloudinaryFolder": "vgvt/gallery/sciencebition-2018-19-magadi"
}
```

#### 4.2 Create Image List
For each album, create a list of all image URLs:

```json
{
  "albumId": "sciencebition-2018-19-magadi",
  "images": [
    {
      "url": "https://res.cloudinary.com/.../image1.jpg",
      "thumbnail": "https://res.cloudinary.com/.../w_300,h_300,c_fill/image1.jpg",
      "alt": "Sciencebition 2018-19 @ Magadi - Image 1"
    },
    // ... more images
  ]
}
```

### Phase 5: Implementation in Platform

#### 5.1 Gallery Component
```tsx
// components/GalleryAlbum.tsx
import Image from 'next/image'

export function GalleryAlbum({ album }) {
  return (
    <div className="gallery-album">
      <Image
        src={album.thumbnailUrl}
        alt={album.title}
        width={400}
        height={300}
      />
      <h3>{album.title}</h3>
      <p>{album.year} • {album.location}</p>
      <a href={`/gallery/${album.id}`}>
        View Album ({album.imageCount} photos)
      </a>
    </div>
  )
}
```

#### 5.2 Lightbox/Modal for Image Viewing
Use a library like `react-image-gallery` or `next-image-gallery` to display images in a lightbox.

---

## Recommendation

### For MVP/Quick Launch: **Option A (Keep External Links)**
- Fastest to implement
- No migration overhead
- Can migrate later if needed

### For Production/Long-term: **Option B (Rehost on Cloudinary)**
- Better user experience
- Full control and reliability
- Better SEO and performance

### Hybrid Approach (Best of Both)
1. **Phase 1:** Launch with external links (Option A)
2. **Phase 2:** Gradually migrate albums to Cloudinary (Option B)
3. **Phase 3:** Update links as albums are migrated

---

## Checklist

### Option A Implementation
- [ ] Extract all Google Photos/goo.gl URLs
- [ ] Update `content/gallery.json` with URLs
- [ ] Create gallery component with external links
- [ ] Test all links are accessible
- [ ] Add "Opens in new tab" indicator

### Option B Implementation
- [ ] Set up Cloudinary account
- [ ] Extract all gallery URLs
- [ ] Download all images (organized by album)
- [ ] Create upload script
- [ ] Upload all images to Cloudinary
- [ ] Update `content/gallery.json` with Cloudinary URLs
- [ ] Create gallery components with Cloudinary integration
- [ ] Test image loading and optimization
- [ ] Set up image CDN caching

---

## Estimated Time

- **Option A:** 2-4 hours (extract URLs, update JSON, create components)
- **Option B:** 8-16 hours (download, upload, test, implement)

---

## Next Steps

1. **Decide on approach** (A, B, or Hybrid)
2. **If Option A:** Extract URLs and update gallery.json
3. **If Option B:** Follow Phase 1-5 steps above
4. **Update About page** with the content you just provided (founders, trustees info)

