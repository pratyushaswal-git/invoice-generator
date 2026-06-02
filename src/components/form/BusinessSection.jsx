import { useInvoice } from '../../context/InvoiceContext.jsx'
import FieldRow from './FieldRow.jsx'
import LogoUpload from './LogoUpload.jsx'
import { sectionHeadingClass } from '../ui/ui.js'

export default function BusinessSection() {
  const { invoice, setField, toggleVisible } = useInvoice()
  const b = invoice.business

  return (
    <section class="mb-6">
      <h2 class={sectionHeadingClass + ' mb-3'}>Your business</h2>
      <LogoUpload />
      <FieldRow label="Business name"   field={b.name}    onChange={v => setField('business','name',v)}    onToggle={() => toggleVisible('business','name')}    placeholder="Acme Studio" />
      <FieldRow label="Tagline"         field={b.tagline} onChange={v => setField('business','tagline',v)} onToggle={() => toggleVisible('business','tagline')} placeholder="Design & Development" />
      <FieldRow label="Address"         field={b.address} onChange={v => setField('business','address',v)} onToggle={() => toggleVisible('business','address')} placeholder={"123 Main St\nCity, State 400001"} multiline />
      <FieldRow label="GST / Tax No."   field={b.gst}     onChange={v => setField('business','gst',v)}     onToggle={() => toggleVisible('business','gst')}     placeholder="27AAACM1234K1ZP" />
      <FieldRow label="Email"           field={b.email}   onChange={v => setField('business','email',v)}   onToggle={() => toggleVisible('business','email')}   placeholder="hello@acme.com" type="email" />
      <FieldRow label="Phone"           field={b.phone}   onChange={v => setField('business','phone',v)}   onToggle={() => toggleVisible('business','phone')}   placeholder="+91 98765 43210" type="tel" />
      <FieldRow label="Website"         field={b.website} onChange={v => setField('business','website',v)} onToggle={() => toggleVisible('business','website')} placeholder="www.acme.com" />
    </section>
  )
}
