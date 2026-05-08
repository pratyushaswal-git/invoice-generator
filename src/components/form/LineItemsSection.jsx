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

      {/* Column headers */}
      <div class="grid grid-cols-[1fr_52px_72px_76px_20px] gap-x-2 px-1 mb-1">
        <span class="text-xs text-gray-400">Description</span>
        <span class="text-xs text-gray-400 text-right">Qty</span>
        <span class="text-xs text-gray-400 text-right">Rate</span>
        <span class="text-xs text-gray-400 text-right">Amount</span>
        <span />
      </div>

      <div class="border border-gray-100 rounded-lg overflow-hidden">
        {lineItems.map((item, idx) => (
          <div key={item.id} class={`px-2 py-2 ${idx < lineItems.length - 1 ? 'border-b border-gray-100' : ''}`}>
            {/* Main row: description | qty | rate | amount | delete */}
            <div class="grid grid-cols-[1fr_52px_72px_76px_20px] gap-x-2 items-center">
              <input
                type="text"
                value={item.description}
                onInput={(e) => setLineItem(item.id, 'description', e.target.value)}
                placeholder="Item or service description"
                class="text-sm bg-white border border-gray-200 rounded px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-gray-300 placeholder:text-gray-300 min-w-0"
              />
              <input
                type="number"
                value={item.qty}
                min="0"
                onInput={(e) => setLineItem(item.id, 'qty', e.target.value)}
                class="text-sm text-right bg-white border border-gray-200 rounded px-1.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-gray-300 w-full"
              />
              <input
                type="number"
                value={item.rate}
                min="0"
                placeholder="0"
                onInput={(e) => setLineItem(item.id, 'rate', e.target.value)}
                class="text-sm text-right bg-white border border-gray-200 rounded px-1.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-gray-300 placeholder:text-gray-300 w-full"
              />
              <span class="text-sm text-right text-gray-600 tabular-nums pr-0.5">
                {formatCurrency(getAmount(item), currency)}
              </span>
              <button
                onClick={() => removeLineItem(item.id)}
                disabled={lineItems.length <= 1}
                title="Remove row"
                class="text-gray-300 hover:text-red-400 disabled:opacity-0 disabled:pointer-events-none transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            {/* Note row — subtle, below description */}
            <div class="mt-0.5 pl-1">
              <input
                type="text"
                value={item.note}
                onInput={(e) => setLineItem(item.id, 'note', e.target.value)}
                placeholder="Additional detail…"
                class="w-full text-xs text-gray-400 bg-transparent border-none focus:outline-none placeholder:text-gray-300"
              />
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
