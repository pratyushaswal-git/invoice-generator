import { useInvoice } from '../../context/InvoiceContext.jsx'
import FieldRow from './FieldRow.jsx'

const CURRENCIES = ['₹', '$', '€', '£', '¥', 'AED', 'SGD']

export default function MetaSection() {
  const { invoice, setField, toggleVisible } = useInvoice()
  const m = invoice.meta

  return (
    <section class="mb-6">
      <h2 class="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Invoice details</h2>
      <FieldRow label="Invoice number" field={m.invoiceNumber} onChange={v => setField('meta','invoiceNumber',v)} onToggle={() => toggleVisible('meta','invoiceNumber')} placeholder="INV-001" />
      <FieldRow label="Issue date"     field={m.issueDate}     onChange={v => setField('meta','issueDate',v)}     onToggle={() => toggleVisible('meta','issueDate')}     placeholder="" type="date" />
      <FieldRow label="Due date"       field={m.dueDate}       onChange={v => setField('meta','dueDate',v)}       onToggle={() => toggleVisible('meta','dueDate')}       placeholder="" type="date" />
      <FieldRow label="PO number"      field={m.poNumber}      onChange={v => setField('meta','poNumber',v)}      onToggle={() => toggleVisible('meta','poNumber')}      placeholder="PO-2024-001" />

      <div class="py-2">
        <label class="block text-xs text-gray-500 mb-1">Currency</label>
        <div class="flex flex-wrap gap-2">
          {CURRENCIES.map(c => (
            <button
              key={c}
              onClick={() => setField('meta', 'currency', c)}
              class={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                m.currency.value === c
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
