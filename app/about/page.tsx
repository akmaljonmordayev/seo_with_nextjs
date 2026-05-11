import type { Metadata } from 'next'
import AboutClient from './AboutClient'

export const metadata: Metadata = {
  title: 'About Us – My Modern Online Store',
  description: 'Learn about our mission, meet the team, and discover why thousands of teams choose MyApp.',
  keywords: ['about', 'team', 'mission', 'online store', 'company'],
}

export default function AboutPage() {
  return <AboutClient />
}
