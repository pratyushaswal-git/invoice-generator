import { useInvoice } from '../../context/InvoiceContext.jsx'
import { inputClassSm, sectionHeadingClass } from '../ui/ui.js'
import { XIcon, PlusIcon } from '../ui/icons.jsx'

export default function TaxRowsSection() {
  const { invoice, setTaxRow, addTaxRow, removeTaxRow } = useInvoice()
  const { taxRows, meta } = invoice
  const currency = meta.currency.value

  return (
    <section class="mb-6">
      <h2 class={sectionHeadingClass + ' mb-3'}>Tax &amp; charges</h2>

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
                class={inputClassSm}
              />
              <input
                type="number"
                value={row.value}
                onInput={(e) => setTaxRow(row.id, 'value', e.target.value)}
                placeholder="0"
                class={inputClassSm + ' text-right'}
              />
              <button
                onClick={() => setTaxRow(row.id, 'type', row.type === 'percent' ? 'fixed' : 'percent')}
                title={row.type === 'percent' ? 'Switch to fixed amount' : 'Switch to percentage'}
                class={`text-xs font-semibold border rounded-lg py-1.5 w-full transition tabular-nums ${
                  row.type === 'percent'
                    ? 'border-brand-200 bg-brand-50 text-brand-700 hover:bg-brand-100'
                    : 'border-gray-200 text-gray-600 hover:border-gray-400 hover:bg-gray-50'
                }`}
              >
                {row.type === 'percent' ? '%' : currency}
              </button>
              <button
                onClick={() => removeTaxRow(row.id)}
                title="Remove"
                class="text-gray-300 hover:text-red-500 transition-colors"
              >
                <XIcon size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={addTaxRow}
        class="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
      >
        <PlusIcon size={14} />
        Add tax / charge
      </button>
    </section>
  )
}
