import { redirect } from 'next/navigation'
import Link from 'next/link'

/**
 * Signup page - redirects to onboarding
 * In multi-tenant system, users must be part of an organization.
 * New organizations should use the onboarding flow.
 */
export default function SignupPage() {
  redirect('/onboard')
}

