import { useInvoice } from '../../context/InvoiceContext.jsx'

export default function TaxRowsSection() {
  const { invoice, setTaxRow, addTaxRow, removeTaxRow } = useInvoice()
  const { taxRows, meta } = invoice
  const currency = meta.currency.value

  return (
    <section class="mb-6">
      <h2 class="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Tax &amp; charges</h2>

      {taxRows.length > 0 && (
        <div class="space-y-2 mb-3">
          {/* Header */}
          <div class="grid grid-cols-[1fr_80px_52px_20px] gap-1.5 px-1">
            <span class="text-xs text-gray-400">Label</span>
            <span class="text-xs text-gray-400 text-right">Value</span>
            <span class="text-xs text-gray-400 text-center">Type</span>
            <span />
          </div>

          {taxRows.map((row) => (
            <div key={row.id} class="grid grid-cols-[1fr_80px_52px_20px] gap-1.5 items-center">
              <input
                type="text"
                value={row.label}
                onInput={(e) => setTaxRow(row.id, 'label', e.target.value)}
                placeholder="e.g. GST @ 18%"
                class="text-sm border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-gray-300 placeholder:text-gray-300 w-full"
              />
              <input
                type="number"
                value={row.value}
                onInput={(e) => setTaxRow(row.id, 'value', e.target.value)}
                placeholder="0"
                class="text-sm text-right border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-gray-300 placeholder:text-gray-300 w-full"
              />
              <button
                onClick={() => setTaxRow(row.id, 'type', row.type === 'percent' ? 'fixed' : 'percent')}
                title={row.type === 'percent' ? 'Switch to fixed amount' : 'Switch to percentage'}
                class="text-xs font-semibold border border-gray-200 rounded-lg py-1.5 w-full hover:border-gray-400 hover:bg-gray-50 transition-colors tabular-nums"
              >
                {row.type === 'percent' ? '%' : currency}
              </button>
              <button
                onClick={() => removeTaxRow(row.id)}
                title="Remove"
                class="text-gray-300 hover:text-red-400 transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={addTaxRow}
        class="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        Add tax / charge
      </button>
    </section>
  )
}
