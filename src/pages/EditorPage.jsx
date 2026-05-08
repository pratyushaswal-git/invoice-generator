import { useState, useEffect } from 'preact/hooks'
import { useLocation } from 'wouter/preact'
import { useAuth } from '../context/AuthContext.jsx'
import { InvoiceProvider } from '../context/InvoiceContext.jsx'
import { getProfile } from '../services/profile.js'
import { getInvoice, createInvoice, updateInvoice, getNextInvoiceNumber } from '../services/invoices.js'
import { initialState } from '../state/initialState.js'
import NavHeader from '../components/NavHeader.jsx'
import AppShell from '../components/AppShell.jsx'

function buildNewInvoiceState(userId) {
  const profile  = getProfile(userId)
  const nextNum  = getNextInvoiceNumber(userId)
  const today    = new Date().toISOString().split('T')[0]

  return {
    ...initialState,
    business: profile || initialState.business,
    meta: {
      ...initialState.meta,
      invoiceNumber: { value: nextNum, visible: true },
      issueDate:     { value: today,   visible: true },
    },
  }
}

export default function EditorPage() {
  const { session } = useAuth()
  const [, navigate] = useLocation()

  const urlId = new URLSearchParams(window.location.search).get('id') || null

  // Compute initial invoice state once
  const [initialInvoice] = useState(() => {
    if (urlId) {
      const record = getInvoice(session.userId, urlId)
      return record ? record.data : buildNewInvoiceState(session.userId)
    }
    return buildNewInvoiceState(session.userId)
  })

  const [currentId, setCurrentId] = useState(urlId)
  const [savedFeedback, setSavedFeedback] = useState(false)

  // Wire up beforeprint / afterprint so the invoice moves to body for printing
  useEffect(() => {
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
  }, [])

  const showSavedFeedback = () => {
    setSavedFeedback(true)
    setTimeout(() => setSavedFeedback(false), 2000)
  }

  const handleSave = (invoiceState) => {
    if (currentId) {
      updateInvoice(session.userId, currentId, invoiceState)
      showSavedFeedback()
    } else {
      const newId = createInvoice(session.userId, invoiceState)
      setCurrentId(newId)
      navigate(`/editor?id=${newId}`, { replace: true })
      showSavedFeedback()
    }
  }

  return (
    <div class="min-h-screen flex flex-col">
      <NavHeader backToDashboard />
      <div class="flex-1">
        <InvoiceProvider initialInvoice={initialInvoice}>
          <AppShell onSave={handleSave} savedFeedback={savedFeedback} />
        </InvoiceProvider>
      </div>
    </div>
  )
}
