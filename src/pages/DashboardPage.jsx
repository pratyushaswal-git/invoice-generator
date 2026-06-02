import { useState, useEffect } from 'preact/hooks'
import { useLocation } from 'wouter/preact'
import { useAuth } from '../context/AuthContext.jsx'
import { listInvoices, deleteInvoice } from '../services/invoices.js'
import NavHeader from '../components/NavHeader.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Loader from '../components/ui/Loader.jsx'
import { PlusIcon, FileTextIcon } from '../components/ui/icons.jsx'

const VIEW_STORAGE_KEY = 'dashboard_view'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

function StatusBadge({ status }) {
  return status === 'paid'
    ? <Badge tone="success">Paid</Badge>
    : <Badge tone="warning">Unpaid</Badge>
}

/* ─── Card view ─────────────────────────────────────────── */

function InvoiceCard({ inv, onDelete, onOpen }) {
  const [confirming, setConfirming] = useState(false)

  return (
    <Card hover class="p-5 flex flex-col gap-3">
      <div class="flex items-start justify-between gap-2">
        <span class="text-base font-bold text-gray-900 tracking-tight">{inv.invoiceNumber}</span>
        <StatusBadge status={inv.status} />
      </div>
      <div>
        <p class="text-sm font-medium text-gray-800 leading-tight">{inv.clientName}</p>
        <p class="text-xs text-gray-400 mt-1">Updated {formatDate(inv.updatedAt)}</p>
      </div>
      <div class="flex items-center gap-2 mt-1">
        <Button onClick={onOpen} size="sm" class="flex-1">Open</Button>
        {confirming ? (
          <div class="flex items-center gap-1.5">
            <span class="text-xs text-gray-500">Sure?</span>
            <Button variant="danger" size="sm" onClick={() => { onDelete(); setConfirming(false) }}>Yes</Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>No</Button>
          </div>
        ) : (
          <Button variant="secondary" size="sm" onClick={() => setConfirming(true)}>Delete</Button>
        )}
      </div>
    </Card>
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
    <tr class="border-t border-gray-100 hover:bg-brand-50/40 transition-colors">
      <td class="px-4 py-3.5 text-sm font-semibold text-gray-900 whitespace-nowrap">
        {inv.invoiceNumber}
      </td>
      <td class="px-4 py-3.5 text-sm text-gray-700">
        {inv.clientName}
      </td>
      <td class="px-4 py-3.5 text-xs text-gray-500 whitespace-nowrap">
        {formatDate(inv.updatedAt)}
      </td>
      <td class="px-4 py-3.5">
        <StatusBadge status={inv.status} />
      </td>
      <td class="px-4 py-3.5 text-right whitespace-nowrap">
        {confirming ? (
          <span class="inline-flex items-center gap-1.5">
            <span class="text-xs text-gray-500">Sure?</span>
            <Button variant="danger" size="sm" onClick={() => { onDelete(); setConfirming(false) }}>Yes</Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>No</Button>
          </span>
        ) : (
          <span class="inline-flex items-center gap-2">
            <Button size="sm" onClick={onOpen}>Open</Button>
            <Button variant="secondary" size="sm" onClick={() => setConfirming(true)}>Delete</Button>
          </span>
        )}
      </td>
    </tr>
  )
}

function TableView({ invoices, onDelete, onOpen }) {
  return (
    <Card class="overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50/80">
            <tr>
              <th class="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Invoice</th>
              <th class="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Client</th>
              <th class="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Updated</th>
              <th class="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-4 py-3 text-right text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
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
    </Card>
  )
}

/* ─── View toggle ───────────────────────────────────────── */

function ViewToggle({ view, onChange }) {
  const btn = (key, label, icon) => (
    <button
      onClick={() => onChange(key)}
      title={`${label} view`}
      class={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition ${
        view === key
          ? 'bg-white text-brand-700 shadow-sm'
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
    <Card class="flex flex-col items-center justify-center py-20 text-center">
      <div class="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center mb-4 text-brand-500">
        <FileTextIcon size={28} />
      </div>
      <h3 class="text-base font-semibold text-gray-900">No invoices yet</h3>
      <p class="text-sm text-gray-500 mt-1 max-w-xs">
        Create your first invoice and it will appear here.
      </p>
      <Button onClick={onCreate} size="lg" class="mt-5">
        <PlusIcon size={16} /> Create Invoice
      </Button>
    </Card>
  )
}

/* ─── Page ──────────────────────────────────────────────── */

export default function DashboardPage() {
  const { session } = useAuth()
  const [, navigate] = useLocation()
  const [invoices, setInvoices] = useState([])
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState(() => {
    const stored = localStorage.getItem(VIEW_STORAGE_KEY)
    return stored === 'card' ? 'card' : 'table'
  })

  const loadInvoices = async () => {
    let list = await listInvoices(session.userId)
    // Just after signup/seed, the ordered query can briefly lag the writes.
    // Retry a few times (only in that flagged case) until the seeds appear.
    if (list.length === 0 && sessionStorage.getItem('just_seeded')) {
      for (let i = 0; i < 4 && list.length === 0; i++) {
        await new Promise((r) => setTimeout(r, 800))
        list = await listInvoices(session.userId)
      }
    }
    sessionStorage.removeItem('just_seeded')
    setInvoices(list)
    setLoading(false)
  }

  useEffect(() => { loadInvoices() }, [])

  const handleDelete = async (id) => {
    await deleteInvoice(session.userId, id)
    await loadInvoices()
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
        <div class="flex items-end justify-between mb-6 gap-3">
          <div>
            <h1 class="text-2xl font-bold text-gray-900 tracking-tight">Invoices</h1>
            <p class="text-sm text-gray-500 mt-0.5">
              {invoices.length > 0
                ? `${invoices.length} invoice${invoices.length === 1 ? '' : 's'}`
                : 'Manage and create your invoices'}
            </p>
          </div>
          <div class="flex items-center gap-3">
            {invoices.length > 0 && (
              <ViewToggle view={view} onChange={handleViewChange} />
            )}
            <Button onClick={() => navigate('/editor')} class="whitespace-nowrap">
              <PlusIcon size={16} /> New Invoice
            </Button>
          </div>
        </div>

        {loading ? (
          <Loader label="Loading your invoices…" />
        ) : invoices.length === 0 ? (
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
