import type { Metadata } from 'next'
import { AboutView } from '@/features/about/components/about-view'
import { getAboutData } from '@/lib/services/about.service'

export const metadata: Metadata = { title: 'About Us' }

export default async function AboutUsPage() {
  const initialData = await getAboutData()
  return <AboutView initialData={initialData} />
}
