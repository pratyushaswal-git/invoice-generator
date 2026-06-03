import { Link } from 'wouter/preact'
import MarketingHeader from '../../components/marketing/MarketingHeader.jsx'
import MarketingFooter from '../../components/marketing/MarketingFooter.jsx'

export function H2({ children }) {
  return <h2 class="text-xl font-bold text-gray-900 mt-10 mb-3 tracking-tight">{children}</h2>
}
export function P({ children }) {
  return <p class="text-[15px] text-gray-600 leading-relaxed mb-4">{children}</p>
}
export function UL({ children }) {
  return <ul class="list-disc pl-5 space-y-2 text-[15px] text-gray-600 leading-relaxed mb-4">{children}</ul>
}

export default function LegalLayout({ title, updated, children }) {
  return (
    <div class="bg-white min-h-screen flex flex-col">
      <MarketingHeader />
      <main class="flex-1">
        <div class="max-w-3xl mx-auto px-5 py-12 sm:py-16">
          <Link href="/" class="text-sm font-medium text-brand-600 hover:text-brand-700">← Back to home</Link>
          <h1 class="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">{title}</h1>
          <p class="mt-2 text-sm text-gray-400">Last updated: {updated}</p>
          <div class="mt-8">{children}</div>
        </div>
      </main>
      <MarketingFooter />
    </div>
  )
}
