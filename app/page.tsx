import Link from 'next/link'

const features = [
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Built with Next.js App Router and server components for maximum performance.',
  },
  {
    icon: '🎨',
    title: 'Modern Design',
    description: 'Clean, minimal UI with Tailwind CSS — looks great on every screen size.',
  },
  {
    icon: '🔒',
    title: 'Secure by Default',
    description: 'Best-practice security patterns baked in from the very first line of code.',
  },
  {
    icon: '📦',
    title: 'Easy to Extend',
    description: 'Modular component architecture makes adding new features a breeze.',
  },
]

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-linear-to-br from-indigo-600 to-violet-600 text-white">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <span className="inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium mb-6">
            Welcome to MyApp
          </span>
          <h1 className="text-5xl font-extrabold tracking-tight mb-6 leading-tight">
            Build something <br className="hidden sm:block" />
            <span className="text-yellow-300">amazing</span> today
          </h1>
          <p className="mx-auto max-w-xl text-lg text-indigo-100 mb-10">
            A modern web platform that helps teams move faster, ship better products,
            and delight their users at every step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="rounded-xl bg-white text-indigo-600 font-semibold px-8 py-3 hover:bg-indigo-50 transition-colors"
            >
              Get in touch
            </Link>
            <Link
              href="/about"
              className="rounded-xl border border-white/40 text-white font-semibold px-8 py-3 hover:bg-white/10 transition-colors"
            >
              Learn more
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-6 py-20 w-full">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why choose us?</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 border-t border-gray-100">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to get started?</h2>
          <p className="text-gray-500 mb-8">Join thousands of teams already building with MyApp.</p>
          <Link
            href="/contact"
            className="inline-block rounded-xl bg-indigo-600 text-white font-semibold px-8 py-3 hover:bg-indigo-700 transition-colors"
          >
            Start for free
          </Link>
        </div>
      </section>
    </div>
  )
}
