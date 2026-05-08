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
        class="text-xs text-gray-500 hover:text-gray-800 underline underline-offset-2 transition-colors flex-shrink-0"
      >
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
