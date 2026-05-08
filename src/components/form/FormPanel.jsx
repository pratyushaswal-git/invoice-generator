import BusinessSection from './BusinessSection.jsx'
import ClientSection from './ClientSection.jsx'
import MetaSection from './MetaSection.jsx'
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
      <FooterSection />
    </div>
  )
}
