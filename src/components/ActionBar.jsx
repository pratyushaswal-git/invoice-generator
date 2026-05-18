import { useState } from 'preact/hooks'
import { useInvoice } from '../context/InvoiceContext.jsx'

const TEMPLATES = [
  { key: 'minimal', name: 'Clean',   accent: '#1a1a1a' },
  { key: 'fresh',   name: 'Fresh',   accent: '#3d7a6e' },
  { key: 'dark',    name: 'Dark',    accent: '#6366f1' },
  { key: 'premium', name: 'Premium', accent: '#c9a84c' },
]

export default function ActionBar({ pickerUp = false, onSave, savedFeedback = false }) {
  const { invoice, setTemplate } = useInvoice()
  const [open, setOpen] = useState(false)

  const select = (key) => {
    setTemplate(key)
    setOpen(false)
  }

  return (
    <div class="relative flex items-center justify-between gap-3 w-full">

      {/* Inline template picker */}
      {open && (
        <div class={`absolute ${pickerUp ? 'bottom-full mb-2' : 'top-full mt-2'} left-0 z-30 bg-white border border-gray-200 rounded-xl shadow-lg p-2 flex flex-wrap gap-1.5`}>
          {TEMPLATES.map(t => (
            <button
              key={t.key}
              onClick={() => select(t.key)}
              class={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                invoice.template === t.key
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span
                class="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ background: t.accent }}
              />
              {t.name}
            </button>
          ))}
        </div>
      )}

      <button
        onClick={() => setOpen(v => !v)}
        class="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors flex-shrink-0"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>
          <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>
          <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>
          <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/>
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
        </svg>
        {open ? 'Close' : 'Change design'}
      </button>

      <div class="flex items-center gap-2 flex-shrink-0">
        {onSave && (
          <>
            {savedFeedback && (
              <span class="text-xs text-green-600 font-medium">Saved ✓</span>
            )}
            <button
              onClick={() => onSave(invoice)}
              class="px-4 py-2 text-sm font-semibold bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Save
            </button>
          </>
        )}
        <button
          onClick={() => window.print()}
          class="px-4 py-2 text-sm font-semibold bg-gray-900 text-white rounded-lg hover:bg-black transition-colors"
        >
          Download PDF
        </button>
      </div>

    </div>
  )
}
