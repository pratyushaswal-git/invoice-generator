import {
  collection, doc, addDoc, getDoc, getDocsFromServer, updateDoc, deleteDoc,
  query, orderBy, getCountFromServer,
} from 'firebase/firestore'
import { db } from './firebase.js'

const invoicesCol = (uid) => collection(db, 'users', uid, 'invoices')

function summary(state, fallback = {}) {
  return {
    invoiceNumber: state.meta.invoiceNumber.value || fallback.invoiceNumber || '',
    clientName:    state.client.name.value
                   || state.client.company.value
                   || fallback.clientName
                   || 'Unknown Client',
  }
}

export async function listInvoices(uid) {
  // From server (not cache) so freshly-seeded/created invoices always appear,
  // avoiding a read-after-write flash of an empty dashboard.
  const snap = await getDocsFromServer(query(invoicesCol(uid), orderBy('updatedAt', 'desc')))
  return snap.docs.map((d) => {
    const { invoiceNumber, clientName, status, createdAt, updatedAt } = d.data()
    return { id: d.id, invoiceNumber, clientName, status, createdAt, updatedAt }
  })
}

export async function getInvoice(uid, id) {
  const snap = await getDoc(doc(db, 'users', uid, 'invoices', id))
  return snap.exists() ? { id: snap.id, ...snap.data() } : null
}

export async function createInvoice(uid, invoiceState) {
  const now = new Date().toISOString()
  const ref = await addDoc(invoicesCol(uid), {
    ...summary(invoiceState),
    status:    'unpaid',
    createdAt: now,
    updatedAt: now,
    data:      invoiceState,
  })
  return ref.id
}

export async function updateInvoice(uid, id, invoiceState) {
  const ref = doc(db, 'users', uid, 'invoices', id)
  const existing = await getDoc(ref)
  const fallback = existing.exists() ? existing.data() : {}
  await updateDoc(ref, {
    ...summary(invoiceState, fallback),
    updatedAt: new Date().toISOString(),
    data:      invoiceState,
  })
}

export async function deleteInvoice(uid, id) {
  await deleteDoc(doc(db, 'users', uid, 'invoices', id))
}

export async function getNextInvoiceNumber(uid) {
  const countSnap = await getCountFromServer(invoicesCol(uid))
  const count = countSnap.data().count
  return `INV-${String(count + 1).padStart(3, '0')}`
}
