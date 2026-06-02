import { useInvoice } from '../../context/InvoiceContext.jsx'
import FieldRow from './FieldRow.jsx'
import { sectionHeadingClass } from '../ui/ui.js'

export default function FooterSection() {
  const { invoice, setField, toggleVisible } = useInvoice()
  const f = invoice.footer

  return (
    <section class="mb-6">
      <h2 class={sectionHeadingClass + ' mb-3'}>Footer</h2>
      <FieldRow label="Bank details"  field={f.bankDetails} onChange={v => setField('footer','bankDetails',v)} onToggle={() => toggleVisible('footer','bankDetails')} placeholder={"Bank: HDFC Bank\nA/C: 1234567890\nIFSC: HDFC0001234"} multiline />
      <FieldRow label="Notes"         field={f.notes}       onChange={v => setField('footer','notes',v)}       onToggle={() => toggleVisible('footer','notes')}       placeholder="Thank you for your business!" multiline />
      <FieldRow label="Terms"         field={f.terms}       onChange={v => setField('footer','terms',v)}       onToggle={() => toggleVisible('footer','terms')}       placeholder="Payment due within 30 days." multiline />
    </section>
  )
}
