import { useState, useEffect } from 'preact/hooks'
import { useLocation } from 'wouter/preact'
import { useAuth } from '../context/AuthContext.jsx'
import { listInvoices, deleteInvoice } from '../services/invoices.js'
import NavHeader from '../components/NavHeader.jsx'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

function StatusBadge({ status }) {
  const paid = status === 'paid'
  return (
    <span class={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
      paid ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
    }`}>
      {paid ? 'Paid' : 'Unpaid'}
    </span>
  )
}

function InvoiceCard({ inv, onDelete, onOpen }) {
  const [confirming, setConfirming] = useState(false)

  return (
    <div class="bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-3 hover:border-gray-300 transition-colors">
      <div class="flex items-start justify-between gap-2">
        <span class="text-base font-bold text-gray-900">{inv.invoiceNumber}</span>
        <StatusBadge status={inv.status} />
      </div>
      <div>
        <p class="text-sm font-medium text-gray-800 leading-tight">{inv.clientName}</p>
        <p class="text-xs text-gray-400 mt-1">Updated {formatDate(inv.updatedAt)}</p>
      </div>
      <div class="flex items-center gap-2 mt-1">
        <button
          onClick={onOpen}
          class="flex-1 py-2 px-3 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-black transition-colors"
        >
          Open
        </button>
        {confirming ? (
          <div class="flex items-center gap-1.5">
            <span class="text-xs text-gray-600">Sure?</span>
            <button
              onClick={() => { onDelete(); setConfirming(false) }}
              class="py-1.5 px-2.5 text-xs font-medium bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Yes
            </button>
            <button
              onClick={() => setConfirming(false)}
              class="py-1.5 px-2.5 text-xs font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              No
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirming(true)}
            class="py-2 px-3 text-sm font-medium text-gray-500 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  )
}

function EmptyState({ onCreate }) {
  return (
    <div class="flex flex-col items-center justify-center py-24 text-center">
      <div class="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
        <svg class="w-7 h-7 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h3 class="text-base font-semibold text-gray-900">No invoices yet</h3>
      <p class="text-sm text-gray-500 mt-1 max-w-xs">
        Create your first invoice and it will appear here.
      </p>
      <button
        onClick={onCreate}
        class="mt-5 py-2.5 px-5 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-black transition-colors"
      >
        + Create Invoice
      </button>
    </div>
  )
}

export default function DashboardPage() {
  const { session } = useAuth()
  const [, navigate] = useLocation()
  const [invoices, setInvoices] = useState([])

  const loadInvoices = () => {
    setInvoices(listInvoices(session.userId))
  }

  useEffect(() => { loadInvoices() }, [])

  const handleDelete = (id) => {
    deleteInvoice(session.userId, id)
    loadInvoices()
  }

  const handleOpen = (id) => {
    navigate(`/editor?id=${id}`)
  }

  return (
    <div class="min-h-screen bg-gray-50">
      <NavHeader />
      <main class="max-w-6xl mx-auto px-4 py-8">
        <div class="flex items-center justify-between mb-6">
          <h1 class="text-xl font-bold text-gray-900">Your Invoices</h1>
          <button
            onClick={() => navigate('/editor')}
            class="py-2 px-4 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-black transition-colors"
          >
            + New Invoice
          </button>
        </div>

        {invoices.length === 0 ? (
          <EmptyState onCreate={() => navigate('/editor')} />
        ) : (
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {invoices.map(inv => (
              <InvoiceCard
                key={inv.id}
                inv={inv}
                onDelete={() => handleDelete(inv.id)}
                onOpen={() => handleOpen(inv.id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
