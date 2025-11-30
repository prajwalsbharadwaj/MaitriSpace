import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/login')
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Welcome, {session.user.name}!</h2>
        <div className="space-y-2 text-gray-700">
          <p><strong>Email:</strong> {session.user.email}</p>
          <p><strong>Role:</strong> <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded">{session.user.role}</span></p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {session.user.role === 'ADMIN' && (
          <Link
            href="/admin"
            className="card-hover block"
          >
            <h3 className="text-xl font-semibold mb-2">Admin Panel</h3>
            <p className="text-gray-600">Manage users, roles, and platform settings</p>
          </Link>
        )}

        {(session.user.role === 'ADMIN' || session.user.role === 'ORGANIZER') && (
          <Link href="/dashboard/events" className="card-hover block">
            <h3 className="text-xl font-semibold mb-2">Events</h3>
            <p className="text-gray-600">Create and manage events</p>
          </Link>
        )}

        <Link href="/dashboard/media/upload" className="card-hover block">
          <h3 className="text-xl font-semibold mb-2">Upload Media</h3>
          <p className="text-gray-600">Upload images and photos</p>
        </Link>

        <div className="card">
          <h3 className="text-xl font-semibold mb-2">Profile</h3>
          <p className="text-gray-600">Update your profile information</p>
        </div>
      </div>
    </div>
  )
}

