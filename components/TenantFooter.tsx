import Link from 'next/link'
import { prisma } from '@/lib/db'

interface TenantFooterProps {
  tenantSlug: string
}

export default async function TenantFooter({ tenantSlug }: TenantFooterProps) {
  const organization = await prisma.organization.findUnique({
    where: { slug: tenantSlug },
    select: {
      name: true,
      description: true,
      address: true,
      phone: true,
      email: true,
      website: true,
    },
  })

  if (!organization) {
    return null
  }

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div>
            <h3 className="text-white font-bold text-xl mb-4">{organization.name}</h3>
            {organization.description && (
              <p className="text-gray-400 text-sm leading-relaxed">
                {organization.description}
              </p>
            )}
          </div>
          
          {organization.address && (
            <div>
              <h4 className="text-white font-semibold mb-4">Our Location</h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {organization.address}
              </p>
            </div>
          )}
          
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {organization.phone && (
                <li>
                  <a href={`tel:${organization.phone}`} className="hover:text-white transition-colors">
                    Phone: {organization.phone}
                  </a>
                </li>
              )}
              {organization.email && (
                <li>
                  <a href={`mailto:${organization.email}`} className="hover:text-white transition-colors">
                    Email: {organization.email}
                  </a>
                </li>
              )}
              {organization.website && (
                <li>
                  <a 
                    href={organization.website} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Website
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} {organization.name}. All rights reserved.</p>
          <p className="mt-2 text-xs">
            Powered by <Link href="/" className="text-blue-400 hover:text-blue-300">maitriSpace</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}

