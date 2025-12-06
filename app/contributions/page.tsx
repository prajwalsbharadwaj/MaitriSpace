import { prisma } from '@/lib/db'
import Link from 'next/link'
import { withDatabaseErrorHandling } from '@/lib/db-error-handler'

export default async function ContributionsPage() {
  // Get all visible contributions from all organizations with error handling
  const contributions = await withDatabaseErrorHandling(
    () => prisma.contribution.findMany({
      where: {
        visible: true,
      },
      include: {
        organization: {
          select: {
            name: true,
            slug: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 20,
    }),
    []
  ) || []

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Contributions & Stories</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Read articles, stories, and contributions from NGOs using maitriSpace. Discover the impact they&apos;re making in their communities.
        </p>
      </div>

      {contributions.length === 0 ? (
        <div className="bg-gray-50 rounded-xl p-12 text-center border-2 border-dashed border-gray-300">
          <div className="text-5xl mb-4">✍️</div>
          <p className="text-gray-700 text-lg font-semibold mb-2">No contributions yet</p>
          <p className="text-gray-500">Check back soon or visit our <Link href="/portfolio" className="text-blue-600 hover:underline">client organizations</Link> to read their stories.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {contributions.map((contribution) => (
            <div
              key={contribution.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-6 border border-gray-100"
            >
              <div className="mb-4">
                <Link
                  href={`/${contribution.organization.slug}/public`}
                  className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
                >
                  {contribution.organization.name}
                </Link>
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">
                {contribution.title}
              </h3>
              <p className="text-gray-700 line-clamp-4 leading-relaxed mb-4">
                {contribution.content}
              </p>
              <div className="text-sm text-gray-500">
                {new Date(contribution.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

