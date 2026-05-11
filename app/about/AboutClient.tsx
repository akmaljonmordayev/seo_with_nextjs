const team = [
  {
    name: 'Akmal Mordayev',
    role: 'Founder & CEO',
    bio: 'Full-stack developer with 8+ years of experience building scalable web products.',
    avatar: 'AM',
  },
  {
    name: 'Sara Johnson',
    role: 'Head of Design',
    bio: 'Passionate about turning complex problems into simple, beautiful interfaces.',
    avatar: 'SJ',
  },
  {
    name: 'David Kim',
    role: 'Lead Engineer',
    bio: 'Performance enthusiast. If it can be faster, David will make it faster.',
    avatar: 'DK',
  },
]

const stats = [
  { value: '10K+', label: 'Active users' },
  { value: '99.9%', label: 'Uptime' },
  { value: '4.9★', label: 'User rating' },
  { value: '3 yrs', label: 'In business' },
]

export default function AboutClient() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-linear-to-br from-slate-800 to-slate-900 text-white">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4">About MyApp</h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-300">
            We are a small but mighty team on a mission to make web development faster,
            simpler, and more enjoyable for everyone.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-12 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-extrabold text-indigo-600">{s.value}</p>
              <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-5xl px-6 py-16 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our mission</h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              We believe great software should be accessible to every developer, not just
              the ones with enterprise budgets. MyApp was founded in 2022 with one goal:
              give indie developers and small teams the same quality tooling that big
              companies enjoy.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Today we serve over 10,000 teams worldwide, and we are just getting started.
              Every decision we make is guided by our users — real feedback from real
              people building real things.
            </p>
          </div>
          <div className="rounded-2xl bg-indigo-50 p-8 flex flex-col gap-4">
            {['User-first thinking', 'Radical transparency', 'Ship fast, iterate faster', 'No dark patterns — ever'].map((v) => (
              <div key={v} className="flex items-center gap-3">
                <span className="shrink-0 h-6 w-6 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center font-bold">✓</span>
                <span className="text-gray-700 font-medium">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-gray-50 border-t border-gray-100">
        <div className="mx-auto max-w-5xl px-6 py-16 w-full">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Meet the team</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl p-6 shadow-sm text-center">
                <div className="mx-auto h-16 w-16 rounded-full bg-indigo-600 text-white text-xl font-bold flex items-center justify-center mb-4">
                  {member.avatar}
                </div>
                <h3 className="font-semibold text-gray-900">{member.name}</h3>
                <p className="text-sm text-indigo-600 mb-3">{member.role}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
