import siteContent from '@/content/site.json'
import galleryContent from '@/content/gallery.json'

export interface PageSection {
  header: string
  body: string
  images: string[]
}

export interface PageContent {
  pageSlug: string
  title: string
  metaDescription: string
  sections: PageSection[]
  lastUpdated: string | null
}

export interface Album {
  id: string
  title: string
  year?: string
  location?: string | null
  externalUrl?: string
  thumbnailUrl?: string | null
}

export function getHomeContent(): PageContent {
  const page = siteContent.pages.find(p => p.pageSlug === '/')
  return page || siteContent.pages[0]
}

export function getAboutContent(): PageContent {
  const page = siteContent.pages.find(p => p.pageSlug === '/about')
  return page || siteContent.pages[0]
}

export function getContributionsContent(): PageContent {
  const page = siteContent.pages.find(p => p.pageSlug === '/contributions')
  return page || siteContent.pages[0]
}

export function getContactContent(): PageContent {
  const page = siteContent.pages.find(p => p.pageSlug === '/contact')
  return page || siteContent.pages[0]
}

export function getGalleryAlbums(): Album[] {
  return galleryContent.albums.map(album => ({
    id: album.id,
    title: album.title,
    year: album.year,
    location: album.location,
    externalUrl: album.externalUrl !== 'PLACEHOLDER_GOOGLE_PHOTOS_URL' 
      ? album.externalUrl 
      : undefined,
    thumbnailUrl: album.thumbnailUrl,
  }))
}

