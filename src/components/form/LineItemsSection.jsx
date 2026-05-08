import { useInvoice } from '../../context/InvoiceContext.jsx'
import { formatCurrency } from '../../utils/formatCurrency.js'

export default function LineItemsSection() {
  const { invoice, setLineItem, addLineItem, removeLineItem } = useInvoice()
  const { lineItems, meta } = invoice
  const currency = meta.currency.value

  const getAmount = (item) => {
    const qty  = parseFloat(item.qty)  || 0
    const rate = parseFloat(item.rate) || 0
    return qty * rate
  }

  return (
    <section class="mb-6">
      <h2 class="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Line items</h2>

      <div class="space-y-2">
        {/* Header row */}
        <div class="grid grid-cols-[1fr_56px_72px_64px_20px] gap-1.5 px-1">
          <span class="text-xs text-gray-400">Description</span>
          <span class="text-xs text-gray-400 text-right">Qty</span>
          <span class="text-xs text-gray-400 text-right">Rate</span>
          <span class="text-xs text-gray-400 text-right">Amount</span>
          <span />
        </div>

        {lineItems.map((item) => (
          <div key={item.id} class="bg-gray-50 rounded-lg p-2 border border-gray-100">
            {/* Description + note row */}
            <div class="flex items-start gap-1.5 mb-1.5">
              <div class="flex-1 min-w-0">
                <input
                  type="text"
                  value={item.description}
                  onInput={(e) => setLineItem(item.id, 'description', e.target.value)}
                  placeholder="Item or service description"
                  class="w-full text-sm bg-white border border-gray-200 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-gray-300 placeholder:text-gray-300"
                />
                <input
                  type="text"
                  value={item.note}
                  onInput={(e) => setLineItem(item.id, 'note', e.target.value)}
                  placeholder="Additional detail…"
                  class="w-full text-xs bg-transparent border-none px-2 py-1 mt-0.5 focus:outline-none text-gray-400 placeholder:text-gray-300"
                />
              </div>
            </div>

            {/* Qty / Rate / Amount / Delete */}
            <div class="grid grid-cols-[56px_72px_1fr_20px] gap-1.5 items-center">
              <input
                type="number"
                value={item.qty}
                min="0"
                onInput={(e) => setLineItem(item.id, 'qty', e.target.value)}
                class="w-full text-sm text-right bg-white border border-gray-200 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-gray-300"
              />
              <input
                type="number"
                value={item.rate}
                min="0"
                placeholder="0"
                onInput={(e) => setLineItem(item.id, 'rate', e.target.value)}
                class="w-full text-sm text-right bg-white border border-gray-200 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-gray-300 placeholder:text-gray-300"
              />
              <span class="text-sm text-right text-gray-600 px-1 tabular-nums">
                {formatCurrency(getAmount(item), currency)}
              </span>
              <button
                onClick={() => removeLineItem(item.id)}
                disabled={lineItems.length <= 1}
                title="Remove row"
                class="text-gray-300 hover:text-red-400 disabled:opacity-0 disabled:pointer-events-none transition-colors flex-shrink-0"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={addLineItem}
        class="mt-3 flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        Add row
      </button>
    </section>
  )
}
