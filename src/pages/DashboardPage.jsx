import { useState, useEffect } from 'preact/hooks'
import { useLocation } from 'wouter/preact'
import { useAuth } from '../context/AuthContext.jsx'
import { listInvoices, deleteInvoice } from '../services/invoices.js'
import NavHeader from '../components/NavHeader.jsx'

const VIEW_STORAGE_KEY = 'dashboard_view'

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

/* ─── Card view ─────────────────────────────────────────── */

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

function CardView({ invoices, onDelete, onOpen }) {
  return (
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {invoices.map(inv => (
        <InvoiceCard
          key={inv.id}
          inv={inv}
          onDelete={() => onDelete(inv.id)}
          onOpen={() => onOpen(inv.id)}
        />
      ))}
    </div>
  )
}

/* ─── Table view ────────────────────────────────────────── */

function InvoiceRow({ inv, onDelete, onOpen }) {
  const [confirming, setConfirming] = useState(false)

  return (
    <tr class="border-t border-gray-100 hover:bg-gray-50 transition-colors">
      <td class="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">
        {inv.invoiceNumber}
      </td>
      <td class="px-4 py-3 text-sm text-gray-700">
        {inv.clientName}
      </td>
      <td class="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
        {formatDate(inv.updatedAt)}
      </td>
      <td class="px-4 py-3">
        <StatusBadge status={inv.status} />
      </td>
      <td class="px-4 py-3 text-right whitespace-nowrap">
        {confirming ? (
          <span class="inline-flex items-center gap-1.5">
            <span class="text-xs text-gray-600">Sure?</span>
            <button
              onClick={() => { onDelete(); setConfirming(false) }}
              class="py-1 px-2 text-xs font-medium bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              Yes
            </button>
            <button
              onClick={() => setConfirming(false)}
              class="py-1 px-2 text-xs font-medium bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
            >
              No
            </button>
          </span>
        ) : (
          <span class="inline-flex items-center gap-2">
            <button
              onClick={onOpen}
              class="py-1.5 px-3 text-xs font-medium bg-gray-900 text-white rounded-md hover:bg-black transition-colors"
            >
              Open
            </button>
            <button
              onClick={() => setConfirming(true)}
              class="py-1.5 px-3 text-xs font-medium text-gray-500 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              Delete
            </button>
          </span>
        )}
      </td>
    </tr>
  )
}

function TableView({ invoices, onDelete, onOpen }) {
  return (
    <div class="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Invoice</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Client</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Updated</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map(inv => (
              <InvoiceRow
                key={inv.id}
                inv={inv}
                onDelete={() => onDelete(inv.id)}
                onOpen={() => onOpen(inv.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ─── View toggle ───────────────────────────────────────── */

function ViewToggle({ view, onChange }) {
  const btn = (key, label, icon) => (
    <button
      onClick={() => onChange(key)}
      title={`${label} view`}
      class={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors ${
        view === key
          ? 'bg-white text-gray-900 shadow-sm'
          : 'text-gray-500 hover:text-gray-800'
      }`}
    >
      {icon}
      <span class="hidden sm:inline">{label}</span>
    </button>
  )
  return (
    <div class="inline-flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
      {btn('table', 'Table', (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      ))}
      {btn('card', 'Cards', (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
        </svg>
      ))}
    </div>
  )
}

/* ─── Empty state ───────────────────────────────────────── */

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

/* ─── Page ──────────────────────────────────────────────── */

export default function DashboardPage() {
  const { session } = useAuth()
  const [, navigate] = useLocation()
  const [invoices, setInvoices] = useState([])
  const [view, setView] = useState(() => {
    const stored = localStorage.getItem(VIEW_STORAGE_KEY)
    return stored === 'card' ? 'card' : 'table'
  })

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

  const handleViewChange = (next) => {
    setView(next)
    localStorage.setItem(VIEW_STORAGE_KEY, next)
  }

  return (
    <div class="min-h-screen bg-gray-50">
      <NavHeader />
      <main class="max-w-6xl mx-auto px-4 py-8">
        <div class="flex items-center justify-between mb-6 gap-3">
          <h1 class="text-xl font-bold text-gray-900">Your Invoices</h1>
          <div class="flex items-center gap-3">
            {invoices.length > 0 && (
              <ViewToggle view={view} onChange={handleViewChange} />
            )}
            <button
              onClick={() => navigate('/editor')}
              class="py-2 px-4 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-black transition-colors whitespace-nowrap"
            >
              + New Invoice
            </button>
          </div>
        </div>

        {invoices.length === 0 ? (
          <EmptyState onCreate={() => navigate('/editor')} />
        ) : view === 'table' ? (
          <TableView invoices={invoices} onDelete={handleDelete} onOpen={handleOpen} />
        ) : (
          <CardView invoices={invoices} onDelete={handleDelete} onOpen={handleOpen} />
        )}
      </main>
    </div>
  )
}
