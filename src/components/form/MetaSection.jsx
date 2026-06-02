import { useInvoice } from '../../context/InvoiceContext.jsx'
import FieldRow from './FieldRow.jsx'
import { labelClass, sectionHeadingClass } from '../ui/ui.js'

const CURRENCIES = ['₹', '$', '€', '£', '¥', 'AED', 'SGD']

export default function MetaSection() {
  const { invoice, setField, toggleVisible } = useInvoice()
  const m = invoice.meta

  return (
    <section class="mb-6">
      <h2 class={sectionHeadingClass + ' mb-3'}>Invoice details</h2>
      <FieldRow label="Invoice number" field={m.invoiceNumber} onChange={v => setField('meta','invoiceNumber',v)} onToggle={() => toggleVisible('meta','invoiceNumber')} placeholder="INV-001" />
      <FieldRow label="Issue date"     field={m.issueDate}     onChange={v => setField('meta','issueDate',v)}     onToggle={() => toggleVisible('meta','issueDate')}     placeholder="" type="date" />
      <FieldRow label="Due date"       field={m.dueDate}       onChange={v => setField('meta','dueDate',v)}       onToggle={() => toggleVisible('meta','dueDate')}       placeholder="" type="date" />
      <FieldRow label="PO number"      field={m.poNumber}      onChange={v => setField('meta','poNumber',v)}      onToggle={() => toggleVisible('meta','poNumber')}      placeholder="PO-2024-001" />

      <div class="py-2">
        <label class={labelClass}>Currency</label>
        <div class="inline-flex flex-wrap p-1 gap-1 bg-gray-100 rounded-lg">
          {CURRENCIES.map(c => (
            <button
              key={c}
              onClick={() => setField('meta', 'currency', c)}
              class={`px-3 py-1.5 text-sm font-medium rounded-md transition ${
                m.currency.value === c
                  ? 'bg-white text-brand-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-800'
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
