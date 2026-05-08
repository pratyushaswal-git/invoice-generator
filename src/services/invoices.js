function getAll(userId) {
  const raw = localStorage.getItem(`invoices_${userId}`)
  return raw ? JSON.parse(raw) : []
}

function setAll(userId, invoices) {
  localStorage.setItem(`invoices_${userId}`, JSON.stringify(invoices))
}

export function listInvoices(userId) {
  return getAll(userId)
    .map(({ id, invoiceNumber, clientName, status, createdAt, updatedAt }) =>
      ({ id, invoiceNumber, clientName, status, createdAt, updatedAt }))
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
}

export function getInvoice(userId, id) {
  return getAll(userId).find(inv => inv.id === id) || null
}

export function createInvoice(userId, invoiceState) {
  const all = getAll(userId)
  const newRecord = {
    id: `inv-${Date.now()}`,
    invoiceNumber: invoiceState.meta.invoiceNumber.value || '',
    clientName:    invoiceState.client.name.value
                   || invoiceState.client.company.value
                   || 'Unknown Client',
    status:        'unpaid',
    createdAt:     new Date().toISOString(),
    updatedAt:     new Date().toISOString(),
    data:          invoiceState,
  }
  setAll(userId, [...all, newRecord])
  return newRecord.id
}

export function updateInvoice(userId, id, invoiceState) {
  const all = getAll(userId)
  const updated = all.map(inv =>
    inv.id !== id ? inv : {
      ...inv,
      invoiceNumber: invoiceState.meta.invoiceNumber.value || inv.invoiceNumber,
      clientName:    invoiceState.client.name.value
                     || invoiceState.client.company.value
                     || inv.clientName,
      updatedAt:     new Date().toISOString(),
      data:          invoiceState,
    }
  )
  setAll(userId, updated)
}

export function deleteInvoice(userId, id) {
  setAll(userId, getAll(userId).filter(inv => inv.id !== id))
}

export function getNextInvoiceNumber(userId) {
  const count = getAll(userId).length
  return `INV-${String(count + 1).padStart(3, '0')}`
}
