import { useState } from 'preact/hooks'
import { InvoiceProvider } from './context/InvoiceContext.jsx'
import TemplateSelector from './components/TemplateSelector.jsx'

export default function App() {
  const [step, setStep] = useState(0)

  return (
    <InvoiceProvider>
      {step === 0 && <TemplateSelector onSelect={() => setStep(1)} />}
      {step === 1 && <div class="p-4 text-gray-500">Editor coming soon…</div>}
    </InvoiceProvider>
  )
}
