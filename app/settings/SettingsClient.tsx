'use client'

import { useState } from 'react'

export default function SettingsClient() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    marketing: false,
  })

  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system')
  const [language, setLanguage] = useState('en')
  const [saved, setSaved] = useState(false)

  function handleSave() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-12 w-full">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
      <p className="text-gray-500 mb-10">
        Manage your account preferences and notifications.
      </p>

      <div className="flex flex-col gap-6">
        {/* Profile */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-5">Profile</h2>
          <div className="flex flex-col gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">First name</label>
                <input
                  type="text"
                  defaultValue="Akmal"
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">Last name</label>
                <input
                  type="text"
                  defaultValue="Mordayev"
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                defaultValue="akmal@myapp.dev"
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Bio</label>
              <textarea
                rows={3}
                defaultValue="Full-stack developer building cool things on the web."
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition resize-none"
              />
            </div>
          </div>
        </section>

        {/* Appearance */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-5">Appearance</h2>
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Theme</p>
              <div className="flex gap-3">
                {(['light', 'dark', 'system'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`rounded-xl px-5 py-2.5 text-sm font-medium border transition-all capitalize ${
                      theme === t
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition bg-white"
              >
                <option value="en">English</option>
                <option value="uz">O&apos;zbek</option>
                <option value="ru">Русский</option>
                <option value="de">Deutsch</option>
              </select>
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-5">Notifications</h2>
          <div className="flex flex-col divide-y divide-gray-50">
            {(
              [
                { key: 'email', label: 'Email notifications', desc: 'Receive updates and alerts via email.' },
                { key: 'push', label: 'Push notifications', desc: 'Browser push alerts for important events.' },
                { key: 'marketing', label: 'Marketing emails', desc: 'News, tips, and product announcements.' },
              ] as const
            ).map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between py-4">
                <div>
                  <p className="text-sm font-medium text-gray-800">{label}</p>
                  <p className="text-xs text-gray-400">{desc}</p>
                </div>
                <button
                  onClick={() => setNotifications((n) => ({ ...n, [key]: !n[key] }))}
                  className={`relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    notifications[key] ? 'bg-indigo-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
                      notifications[key] ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Danger zone */}
        <section className="rounded-2xl border border-red-100 bg-red-50 p-6">
          <h2 className="text-lg font-semibold text-red-700 mb-2">Danger zone</h2>
          <p className="text-sm text-red-500 mb-4">
            Once you delete your account, all data is permanently removed and cannot be recovered.
          </p>
          <button className="rounded-xl border border-red-300 text-red-600 font-semibold px-5 py-2.5 text-sm hover:bg-red-100 transition-colors">
            Delete account
          </button>
        </section>

        {/* Save */}
        <div className="flex items-center justify-between">
          <p className={`text-sm font-medium transition-opacity ${saved ? 'text-emerald-600 opacity-100' : 'opacity-0'}`}>
            ✓ Changes saved
          </p>
          <button
            onClick={handleSave}
            className="ml-auto rounded-xl bg-indigo-600 text-white font-semibold px-8 py-3 hover:bg-indigo-700 transition-colors"
          >
            Save changes
          </button>
        </div>
      </div>
    </div>
  )
}
