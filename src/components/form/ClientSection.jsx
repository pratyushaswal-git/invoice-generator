import { useInvoice } from '../../context/InvoiceContext.jsx'
import FieldRow from './FieldRow.jsx'
import { sectionHeadingClass } from '../ui/ui.js'

export default function ClientSection() {
  const { invoice, setField, toggleVisible } = useInvoice()
  const c = invoice.client

  return (
    <section class="mb-6">
      <h2 class={sectionHeadingClass + ' mb-3'}>Bill to</h2>
      <FieldRow label="Client name"    field={c.name}    onChange={v => setField('client','name',v)}    onToggle={() => toggleVisible('client','name')}    placeholder="Jane Smith" />
      <FieldRow label="Company"        field={c.company} onChange={v => setField('client','company',v)} onToggle={() => toggleVisible('client','company')} placeholder="Client Corp Ltd." />
      <FieldRow label="Address"        field={c.address} onChange={v => setField('client','address',v)} onToggle={() => toggleVisible('client','address')} placeholder={"456 Client Ave\nCity, State 400002"} multiline />
      <FieldRow label="GST / Tax No."  field={c.gst}     onChange={v => setField('client','gst',v)}     onToggle={() => toggleVisible('client','gst')}     placeholder="29AABCU9603R1ZX" />
      <FieldRow label="Email"          field={c.email}   onChange={v => setField('client','email',v)}   onToggle={() => toggleVisible('client','email')}   placeholder="accounts@clientcorp.com" type="email" />
    </section>
  )
}
