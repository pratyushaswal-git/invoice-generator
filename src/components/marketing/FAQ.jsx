import { useState } from 'preact/hooks'

const ITEMS = [
  {
    q: 'Is it really free?',
    a: 'Yes. You can create, save, and download unlimited invoices for free. There are no watermarks on your PDFs and no per-invoice charges.',
  },
  {
    q: 'Do I need to install anything?',
    a: 'No. Invoice Generator runs entirely in your browser. There is nothing to download or install — just open the app and start invoicing. The PDF is produced by your browser’s native print engine, so the text stays crisp and selectable.',
  },
  {
    q: 'Is my data safe?',
    a: 'Your account and invoices are stored privately in your own space and are only accessible when you’re signed in. We never sell or share your data, and we don’t run advertising or cross-site tracking. You can request deletion of your account and data at any time.',
  },
  {
    q: 'Can I add my logo, GST number, and choose a currency?',
    a: 'Absolutely. Upload your logo, add tax/GST numbers, pick from multiple currencies, and add custom tax or charge rows. Every field can be shown or hidden per invoice, so each document only shows what you need.',
  },
  {
    q: 'Can I get a custom or white-label version for my business?',
    a: 'Yes — this app was custom-built and can be tailored to your brand, workflow, or product. If you’d like a similar tool (or something entirely different) built for you, reach out via the contact section below.',
  },
]

function Item({ q, a, open, onToggle }) {
  return (
    <div class="border border-gray-200 rounded-xl bg-white overflow-hidden">
      <button
        onClick={onToggle}
        class="w-full flex items-center justify-between gap-4 text-left px-5 py-4 hover:bg-gray-50 transition-colors"
      >
        <span class="text-sm sm:text-base font-semibold text-gray-900">{q}</span>
        <span class={`text-brand-600 flex-shrink-0 transition-transform ${open ? 'rotate-45' : ''}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </span>
      </button>
      {open && (
        <div class="px-5 pb-4 -mt-1 text-sm text-gray-600 leading-relaxed animate-fade-in">{a}</div>
      )}
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <div class="max-w-3xl mx-auto space-y-3">
      {ITEMS.map((item, i) => (
        <Item key={i} {...item} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
      ))}
    </div>
  )
}
