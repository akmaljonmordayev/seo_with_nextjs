const contactInfo = [
  { icon: '📧', label: 'Email', value: 'hello@myapp.dev' },
  { icon: '📞', label: 'Phone', value: '+1 (555) 000-1234' },
  { icon: '📍', label: 'Address', value: '123 Dev Street, San Francisco, CA 94103' },
  { icon: '🕐', label: 'Hours', value: 'Mon – Fri, 9 AM – 6 PM (PST)' },
]

export default function ContactClient() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-linear-to-br from-emerald-600 to-teal-600 text-white">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4">Get in touch</h1>
          <p className="mx-auto max-w-xl text-lg text-emerald-100">
            Have a question, idea, or just want to say hi? We would love to hear from you.
            Our team usually responds within 24 hours.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 w-full grid md:grid-cols-2 gap-12">
        {/* Form */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
          <form className="flex flex-col gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">First name</label>
                <input
                  type="text"
                  placeholder="John"
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">Last name</label>
                <input
                  type="text"
                  placeholder="Doe"
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                placeholder="john@example.com"
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Subject</label>
              <input
                type="text"
                placeholder="How can we help?"
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Message</label>
              <textarea
                rows={5}
                placeholder="Tell us more..."
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition resize-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-emerald-600 text-white font-semibold px-6 py-3 hover:bg-emerald-700 transition-colors mt-1"
            >
              Send message
            </button>
          </form>
        </div>

        {/* Contact info */}
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-gray-900">Contact information</h2>
          <div className="flex flex-col gap-4">
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-start gap-4 rounded-2xl bg-gray-50 p-4">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-0.5">{item.label}</p>
                  <p className="text-sm text-gray-700 font-medium">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-6 mt-2">
            <p className="text-sm font-semibold text-emerald-700 mb-1">⚡ Fast response guaranteed</p>
            <p className="text-sm text-emerald-600">
              We take every message seriously. Expect a reply within one business day.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
