import BusinessSection from './BusinessSection.jsx'
import ClientSection from './ClientSection.jsx'
import MetaSection from './MetaSection.jsx'
import LineItemsSection from './LineItemsSection.jsx'
import TaxRowsSection from './TaxRowsSection.jsx'
import FooterSection from './FooterSection.jsx'

export default function FormPanel() {
  return (
    <div>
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
