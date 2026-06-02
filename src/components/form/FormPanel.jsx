import { useState } from 'preact/hooks'
import { useInvoice } from '../../context/InvoiceContext.jsx'
import BusinessSection from './BusinessSection.jsx'
import ClientSection from './ClientSection.jsx'
import MetaSection from './MetaSection.jsx'
import LineItemsSection from './LineItemsSection.jsx'
import TaxRowsSection from './TaxRowsSection.jsx'
import FooterSection from './FooterSection.jsx'
import ConfirmDialog from '../ui/ConfirmDialog.jsx'

export default function FormPanel() {
  const { resetInvoice } = useInvoice()
  const [confirmClear, setConfirmClear] = useState(false)

  return (
    <div>
      <div class="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
        <span class="text-sm font-semibold text-gray-900 tracking-tight">Invoice details</span>
        <button
          onClick={() => setConfirmClear(true)}
          class="text-xs font-medium text-gray-400 hover:text-red-500 transition-colors"
        >
          Clear all
        </button>
      </div>

      <ConfirmDialog
        open={confirmClear}
        title="Clear all data?"
        message="This resets every field to blank. This cannot be undone."
        confirmLabel="Clear all"
        onConfirm={() => { setConfirmClear(false); resetInvoice() }}
        onCancel={() => setConfirmClear(false)}
      />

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
