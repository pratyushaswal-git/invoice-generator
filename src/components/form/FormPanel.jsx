import { useInvoice } from '../../context/InvoiceContext.jsx'
import BusinessSection from './BusinessSection.jsx'
import ClientSection from './ClientSection.jsx'
import MetaSection from './MetaSection.jsx'
import LineItemsSection from './LineItemsSection.jsx'
import TaxRowsSection from './TaxRowsSection.jsx'
import FooterSection from './FooterSection.jsx'

export default function FormPanel() {
  const { resetInvoice } = useInvoice()

  const handleClear = () => {
    if (window.confirm('Clear all invoice data? This cannot be undone.')) {
      resetInvoice()
    }
  }

  return (
    <div>
      <div class="flex items-center justify-between mb-3">
        <span class="text-xs font-semibold uppercase tracking-widest text-gray-400">Invoice form</span>
        <button
          onClick={handleClear}
          class="text-xs text-gray-400 hover:text-red-500 transition-colors"
        >
          Clear all
        </button>
      </div>
      <MetaSection />
      <div class="border-t border-gray-100 my-2" />
      <BusinessSection />
      <div class="border-t border-gray-100 my-2" />
      <ClientSection />
      <div class="border-t border-gray-100 my-2" />
      <LineItemsSection />
      <div class="border-t border-gray-100 my-2" />
      <TaxRowsSection />
      <div class="border-t border-gray-100 my-2" />
      <FooterSection />
    </div>
  )
}
