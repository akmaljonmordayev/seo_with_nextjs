import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      {/* Big 404 */}
      <p className="text-[120px] font-black leading-none text-indigo-100 select-none">
        404
      </p>

      {/* Icon */}
      <div className="-mt-8 mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-600 text-3xl shadow-lg">
        🔍
      </div>

      <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
        Page not found
      </h1>
      <p className="max-w-md text-gray-500 mb-10">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been
        moved, deleted, or perhaps never existed.
      </p>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/"
          className="rounded-xl bg-indigo-600 text-white font-semibold px-8 py-3 hover:bg-indigo-700 transition-colors"
        >
          Go home
        </Link>
        <Link
          href="/contact"
          className="rounded-xl border border-gray-200 text-gray-600 font-semibold px-8 py-3 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
        >
          Contact support
        </Link>
      </div>
    </div>
  )
}
