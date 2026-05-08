import './minimal.css'
import { shouldShow } from '../../utils/shouldShow.js'
import { getSubtotal, getTaxAmount, getTotal } from '../../utils/calc.js'
import { formatCurrency } from '../../utils/formatCurrency.js'

export default function Minimal({ invoice }) {
  const { business, client, meta, lineItems, taxRows, footer } = invoice
  const currency = meta.currency.value
  const subtotal = getSubtotal(lineItems)
  const total = getTotal(lineItems, taxRows)

  const hasMetaRow = shouldShow(meta.issueDate) || shouldShow(meta.dueDate) ||
                     shouldShow(meta.poNumber) || shouldShow(business.gst)

  return (
    <div id="invoice-print-target" class="minimal-invoice">

      {/* ── Header ── */}
      <div class="min-header">
        <div>
          {shouldShow(business.name) && (
            <p class="min-company-name">{business.name.value}</p>
          )}
          {shouldShow(business.tagline) && (
            <p class="min-company-tagline">{business.tagline.value}</p>
          )}
        </div>
        <div class="min-invoice-block">
          <p class="min-invoice-word">INVOICE</p>
          {shouldShow(meta.invoiceNumber) && (
            <p class="min-invoice-number">{meta.invoiceNumber.value}</p>
          )}
        </div>
      </div>

      <hr class="min-rule" />

      {/* ── Meta row (dates, GST) ── */}
      {hasMetaRow && (
        <div class="min-meta-row">
          {shouldShow(meta.issueDate) && (
            <div class="min-meta-item">
              <span class="min-meta-label">Issue Date</span>
              <span class="min-meta-value">{meta.issueDate.value}</span>
            </div>
          )}
          {shouldShow(meta.dueDate) && (
            <div class="min-meta-item">
              <span class="min-meta-label">Due Date</span>
              <span class="min-meta-value">{meta.dueDate.value}</span>
            </div>
          )}
          {shouldShow(meta.poNumber) && (
            <div class="min-meta-item">
              <span class="min-meta-label">PO Number</span>
              <span class="min-meta-value">{meta.poNumber.value}</span>
            </div>
          )}
          {shouldShow(business.gst) && (
            <div class="min-meta-item">
              <span class="min-meta-label">GST / Tax No.</span>
              <span class="min-meta-value">{business.gst.value}</span>
            </div>
          )}
        </div>
      )}

      {/* ── Addresses ── */}
      <div class="min-address-block">
        <div>
          <p class="min-address-label">From</p>
          {shouldShow(business.name) && (
            <p class="min-address-name">{business.name.value}</p>
          )}
          {shouldShow(business.address) && (
            <p class="min-address-line">{business.address.value}</p>
          )}
          {shouldShow(business.email) && (
            <p class="min-address-line">{business.email.value}</p>
          )}
          {shouldShow(business.phone) && (
            <p class="min-address-line">{business.phone.value}</p>
          )}
          {shouldShow(business.website) && (
            <p class="min-address-line">{business.website.value}</p>
          )}
        </div>
        <div>
          <p class="min-address-label">Bill To</p>
          {shouldShow(client.name) && (
            <p class="min-address-name">{client.name.value}</p>
          )}
          {shouldShow(client.company) && (
            <p class="min-address-line">{client.company.value}</p>
          )}
          {shouldShow(client.address) && (
            <p class="min-address-line">{client.address.value}</p>
          )}
          {shouldShow(client.gst) && (
            <p class="min-address-line">GST: {client.gst.value}</p>
          )}
          {shouldShow(client.email) && (
            <p class="min-address-line">{client.email.value}</p>
          )}
        </div>
      </div>

      {/* ── Line items ── */}
      <table class="min-items-table">
        <thead>
          <tr>
            <th style="width:50%">Description</th>
            <th style="width:10%">Qty</th>
            <th style="width:20%">Rate</th>
            <th style="width:20%">Amount</th>
          </tr>
        </thead>
        <tbody>
          {lineItems.map(item => {
            const qty  = parseFloat(item.qty)  || 0
            const rate = parseFloat(item.rate) || 0
            return (
              <tr key={item.id}>
                <td>
                  <div>{item.description || '—'}</div>
                  {item.note && <div class="min-item-note">{item.note}</div>}
                </td>
                <td>{qty}</td>
                <td>{formatCurrency(rate, currency)}</td>
                <td>{formatCurrency(qty * rate, currency)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {/* ── Totals ── */}
      <div class="min-totals-section">
        <div class="min-totals-table">
          <div class="min-totals-row">
            <span class="min-totals-label">Subtotal</span>
            <span class="min-totals-amount">{formatCurrency(subtotal, currency)}</span>
          </div>
          {taxRows.map(row => (
            <div key={row.id} class="min-totals-row">
              <span class="min-totals-label">{row.label || 'Tax'}</span>
              <span class="min-totals-amount">
                {formatCurrency(getTaxAmount(row, subtotal), currency)}
              </span>
            </div>
          ))}
          <div class="min-totals-row min-total-final">
            <span class="min-totals-label">Total</span>
            <span class="min-totals-amount">{formatCurrency(total, currency)}</span>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      {(shouldShow(footer.bankDetails) || shouldShow(footer.notes) || shouldShow(footer.terms)) && (
        <div class="min-footer">
          {shouldShow(footer.bankDetails) && (
            <div>
              <p class="min-footer-label">Bank Details</p>
              <p class="min-footer-value">{footer.bankDetails.value}</p>
            </div>
          )}
          {shouldShow(footer.notes) && (
            <div>
              <p class="min-footer-label">Notes</p>
              <p class="min-footer-value">{footer.notes.value}</p>
            </div>
          )}
          {shouldShow(footer.terms) && (
            <div>
              <p class="min-footer-label">Terms</p>
              <p class="min-footer-value">{footer.terms.value}</p>
            </div>
          )}
        </div>
      )}

    </div>
  )
}
