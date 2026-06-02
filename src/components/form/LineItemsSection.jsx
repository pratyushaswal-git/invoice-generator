import { useInvoice } from '../../context/InvoiceContext.jsx'
import { formatCurrency } from '../../utils/formatCurrency.js'
import { sectionHeadingClass } from '../ui/ui.js'
import { XIcon, PlusIcon } from '../ui/icons.jsx'

const cellInput =
  'text-sm bg-white border border-gray-200 rounded-md px-2 py-1.5 min-w-0 ' +
  'placeholder:text-gray-300 transition-shadow ' +
  'focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/25'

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
      <h2 class={sectionHeadingClass + ' mb-3'}>Line items</h2>

      <div class="border border-gray-200 rounded-xl overflow-hidden">
        {/* Column headers */}
        <div class="grid grid-cols-[1fr_52px_72px_76px_20px] gap-x-2 px-3 py-2 bg-gray-50/80 border-b border-gray-200">
          <span class="text-[11px] font-medium uppercase tracking-wide text-gray-400">Description</span>
          <span class="text-[11px] font-medium uppercase tracking-wide text-gray-400 text-right">Qty</span>
          <span class="text-[11px] font-medium uppercase tracking-wide text-gray-400 text-right">Rate</span>
          <span class="text-[11px] font-medium uppercase tracking-wide text-gray-400 text-right">Amount</span>
          <span />
        </div>

        {lineItems.map((item, idx) => (
          <div key={item.id} class={`px-3 py-2.5 ${idx < lineItems.length - 1 ? 'border-b border-gray-100' : ''}`}>
            {/* Main row: description | qty | rate | amount | delete */}
            <div class="grid grid-cols-[1fr_52px_72px_76px_20px] gap-x-2 items-center">
              <input
                type="text"
                value={item.description}
                onInput={(e) => setLineItem(item.id, 'description', e.target.value)}
                placeholder="Item or service description"
                class={cellInput}
              />
              <input
                type="number"
                value={item.qty}
                min="0"
                onInput={(e) => setLineItem(item.id, 'qty', e.target.value)}
                class={cellInput + ' text-right w-full'}
              />
              <input
                type="number"
                value={item.rate}
                min="0"
                placeholder="0"
                onInput={(e) => setLineItem(item.id, 'rate', e.target.value)}
                class={cellInput + ' text-right w-full'}
              />
              <span class="text-sm font-medium text-right text-gray-700 tabular-nums pr-0.5">
                {formatCurrency(getAmount(item), currency)}
              </span>
              <button
                onClick={() => removeLineItem(item.id)}
                disabled={lineItems.length <= 1}
                title="Remove row"
                class="text-gray-300 hover:text-red-500 disabled:opacity-0 disabled:pointer-events-none transition-colors"
              >
                <XIcon size={14} />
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
        class="mt-3 flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
      >
        <PlusIcon size={14} />
        Add row
      </button>
    </section>
  )
}
