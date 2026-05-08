import { useState, useEffect } from 'preact/hooks'
import { InvoiceProvider } from './context/InvoiceContext.jsx'
import TemplateSelector from './components/TemplateSelector.jsx'
import AppShell from './components/AppShell.jsx'

export default function App() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (step !== 1) return

    let placeholder = null
    let originalParent = null

    const beforePrint = () => {
      const el = document.getElementById('invoice-print-target')
      if (!el) return
      placeholder = document.createComment('print-placeholder')
      originalParent = el.parentNode
      originalParent.insertBefore(placeholder, el)
      document.body.appendChild(el)
      document.body.classList.add('is-printing')
    }

    const afterPrint = () => {
      document.body.classList.remove('is-printing')
      const el = document.getElementById('invoice-print-target')
      if (el && placeholder && originalParent) {
        originalParent.insertBefore(el, placeholder)
        placeholder.parentNode?.removeChild(placeholder)
      }
      placeholder = null
      originalParent = null
    }

    window.addEventListener('beforeprint', beforePrint)
    window.addEventListener('afterprint', afterPrint)
    return () => {
      window.removeEventListener('beforeprint', beforePrint)
      window.removeEventListener('afterprint', afterPrint)
    }
  }, [step])

  return (
    <InvoiceProvider>
      {step === 0 && <TemplateSelector onSelect={() => setStep(1)} />}
      {step === 1 && <AppShell />}
    </InvoiceProvider>
  )
}
