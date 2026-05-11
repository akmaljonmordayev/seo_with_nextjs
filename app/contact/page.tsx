import type { Metadata } from 'next'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
  title: 'Contact – My Modern Online Store',
  description: 'Get in touch with our team. We respond within 24 hours and are happy to help with any question.',
  keywords: ['contact', 'support', 'email', 'online store', 'help'],
}

export default function ContactPage() {
  return <ContactClient />
}
