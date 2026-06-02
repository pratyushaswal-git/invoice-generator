import { useState } from 'preact/hooks'
import { useInvoice } from '../context/InvoiceContext.jsx'
import Button from './ui/Button.jsx'
import { PaletteIcon, DownloadIcon, CheckIcon } from './ui/icons.jsx'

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
        <div class={`absolute ${pickerUp ? 'bottom-full mb-2' : 'top-full mt-2'} left-0 z-30 bg-white border border-gray-200 rounded-xl shadow-popover p-2 flex flex-wrap gap-1.5 animate-fade-in`}>
          {TEMPLATES.map(t => (
            <button
              key={t.key}
              onClick={() => select(t.key)}
              class={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition ${
                invoice.template === t.key
                  ? 'bg-brand-50 text-brand-700 ring-1 ring-brand-200'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span
                class="w-2.5 h-2.5 rounded-full flex-shrink-0 ring-1 ring-black/5"
                style={{ background: t.accent }}
              />
              {t.name}
            </button>
          ))}
        </div>
      )}

      <Button
        variant="secondary"
        onClick={() => setOpen(v => !v)}
        class="flex-shrink-0"
      >
        <PaletteIcon size={15} />
        {open ? 'Close' : 'Change design'}
      </Button>

      <div class="flex items-center gap-2 flex-shrink-0">
        {onSave && (
          <>
            {savedFeedback && (
              <span class="inline-flex items-center gap-1 text-xs text-green-600 font-medium">
                <CheckIcon size={14} /> Saved
              </span>
            )}
            <Button variant="secondary" onClick={() => onSave(invoice)}>
              Save
            </Button>
          </>
        )}
        <Button onClick={() => window.print()}>
          <DownloadIcon size={15} /> Download PDF
        </Button>
      </div>

    </div>
  )
}
