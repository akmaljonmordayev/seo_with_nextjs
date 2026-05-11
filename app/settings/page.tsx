import type { Metadata } from 'next'
import SettingsClient from './SettingsClient'

export const metadata: Metadata = {
  title: 'Settings – My Modern Online Store',
  description: 'Manage your account preferences, notifications, appearance, and security settings.',
  keywords: ['settings', 'account', 'preferences', 'notifications', 'online store'],
}

export default function SettingsPage() {
  return <SettingsClient />
}
