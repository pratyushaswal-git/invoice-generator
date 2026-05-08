import { Suspense } from 'preact/compat'
import { useInvoice } from '../context/InvoiceContext.jsx'
import { templateComponents } from './index.js'

export default function TemplateWrapper() {
  const { invoice } = useInvoice()
  const Template = templateComponents[invoice.template]

  if (!Template) {
    return (
      <div id="invoice-print-target" style="padding:40px;color:#999;font-size:14px;">
        Template "{invoice.template}" not available yet.
      </div>
    )
  }

  return (
    <Suspense fallback={
      <div style="padding:40px;color:#999;font-size:14px;">Loading template…</div>
    }>
      <Template invoice={invoice} />
    </Suspense>
  )
}
