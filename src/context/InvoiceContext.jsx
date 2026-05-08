import { createContext } from 'preact'
import { useContext, useState, useEffect } from 'preact/hooks'
import { initialState } from '../state/initialState.js'

export const InvoiceContext = createContext(null)

export function InvoiceProvider({ children, initialInvoice }) {
  const [invoice, setInvoice] = useState(() => {
    if (initialInvoice) return initialInvoice
    const today = new Date().toISOString().split('T')[0]
    return {
      ...initialState,
      meta: {
        ...initialState.meta,
        issueDate: { value: today, visible: true },
      },
    }
  })

  const setField = (section, field, value) => {
    setInvoice(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: { ...prev[section][field], value },
      },
    }))
  }

  const toggleVisible = (section, field) => {
    setInvoice(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: { ...prev[section][field], visible: !prev[section][field].visible },
      },
    }))
  }

  const setLineItem = (id, field, value) => {
    setInvoice(prev => ({
      ...prev,
      lineItems: prev.lineItems.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }))
  }

  const addLineItem = () => {
    const id = `li-${Date.now()}`
    setInvoice(prev => ({
      ...prev,
      lineItems: [...prev.lineItems, { id, description: '', note: '', qty: '1', rate: '' }],
    }))
  }

  const removeLineItem = (id) => {
    setInvoice(prev => {
      if (prev.lineItems.length <= 1) return prev
      return { ...prev, lineItems: prev.lineItems.filter(item => item.id !== id) }
    })
  }

  const setTaxRow = (id, field, value) => {
    setInvoice(prev => ({
      ...prev,
      taxRows: prev.taxRows.map(row =>
        row.id === id ? { ...row, [field]: value } : row
      ),
    }))
  }

  const addTaxRow = () => {
    const id = `tr-${Date.now()}`
    setInvoice(prev => ({
      ...prev,
      taxRows: [...prev.taxRows, { id, label: '', type: 'percent', value: '' }],
    }))
  }

  const removeTaxRow = (id) => {
    setInvoice(prev => ({
      ...prev,
      taxRows: prev.taxRows.filter(row => row.id !== id),
    }))
  }

  const setTemplate = (template) => {
    setInvoice(prev => ({ ...prev, template }))
  }

  const resetInvoice = () => {
    const today = new Date().toISOString().split('T')[0]
    setInvoice(prev => ({
      ...initialState,
      template: prev.template,
      meta: { ...initialState.meta, issueDate: { value: today, visible: true } },
    }))
  }

  return (
    <InvoiceContext.Provider value={{
      invoice,
      setField,
      toggleVisible,
      setLineItem,
      addLineItem,
      removeLineItem,
      setTaxRow,
      addTaxRow,
      removeTaxRow,
      setTemplate,
      resetInvoice,
    }}>
      {children}
    </InvoiceContext.Provider>
  )
}

export const useInvoice = () => useContext(InvoiceContext)
