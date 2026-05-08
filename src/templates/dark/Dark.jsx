import { useEffect } from 'preact/hooks'
import './dark.css'
import { shouldShow } from '../../utils/shouldShow.js'
import { getSubtotal, getTaxAmount, getTotal } from '../../utils/calc.js'
import { formatCurrency } from '../../utils/formatCurrency.js'

export default function Dark({ invoice }) {
  const { business, client, meta, lineItems, taxRows, footer } = invoice
  const currency = meta.currency.value
  const subtotal = getSubtotal(lineItems)
  const total = getTotal(lineItems, taxRows)

  useEffect(() => {
    const id = 'font-inter'
    if (!document.getElementById(id)) {
      const link = document.createElement('link')
      link.id = id
      link.rel = 'stylesheet'
      link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap'
      document.head.appendChild(link)
    }
  }, [])

  const hasMetaBar = shouldShow(meta.issueDate) || shouldShow(meta.dueDate) ||
                     shouldShow(meta.poNumber) || shouldShow(business.gst) || shouldShow(client.gst)

  return (
    <div id="invoice-print-target" class="dark-invoice">
      <div class="drk-card">

        {/* ── Header ── */}
        <div class="drk-header">
          <div class="drk-company-block">
            {shouldShow(business.logo) && (
              <img src={business.logo.value} alt="Logo" class="drk-logo-img" />
            )}
            {shouldShow(business.name) && (
              <p class="drk-company-name">{business.name.value}</p>
            )}
            {shouldShow(business.tagline) && (
              <p class="drk-company-tagline">{business.tagline.value}</p>
            )}
          </div>
          <div class="drk-invoice-block">
            <p class="drk-invoice-word">Invoice</p>
            {shouldShow(meta.invoiceNumber) && (
              <p class="drk-invoice-number">{meta.invoiceNumber.value}</p>
            )}
          </div>
        </div>

        {/* ── Meta bar ── */}
        {hasMetaBar && (
          <div class="drk-meta-bar">
            {shouldShow(meta.issueDate) && (
              <div class="drk-meta-item">
                <span class="drk-meta-label">Issue Date</span>
                <span class="drk-meta-value">{meta.issueDate.value}</span>
              </div>
            )}
            {shouldShow(meta.dueDate) && (
              <div class="drk-meta-item">
                <span class="drk-meta-label">Due Date</span>
                <span class="drk-meta-value">{meta.dueDate.value}</span>
              </div>
            )}
            {shouldShow(meta.poNumber) && (
              <div class="drk-meta-item">
                <span class="drk-meta-label">PO Number</span>
                <span class="drk-meta-value">{meta.poNumber.value}</span>
              </div>
            )}
            {shouldShow(business.gst) && (
              <div class="drk-meta-item">
                <span class="drk-meta-label">Your GST</span>
                <span class="drk-meta-value">{business.gst.value}</span>
              </div>
            )}
            {shouldShow(client.gst) && (
              <div class="drk-meta-item">
                <span class="drk-meta-label">Client GST</span>
                <span class="drk-meta-value">{client.gst.value}</span>
              </div>
            )}
          </div>
        )}

        {/* ── Addresses ── */}
        <div class="drk-address-block">
          <div class="drk-address-col">
            <p class="drk-section-label">From</p>
            {shouldShow(business.name) && (
              <p class="drk-address-name">{business.name.value}</p>
            )}
            {shouldShow(business.address) && (
              <p class="drk-address-line">{business.address.value}</p>
            )}
            {shouldShow(business.email) && (
              <p class="drk-address-line">{business.email.value}</p>
            )}
            {shouldShow(business.phone) && (
              <p class="drk-address-line">{business.phone.value}</p>
            )}
            {shouldShow(business.website) && (
              <p class="drk-address-line">{business.website.value}</p>
            )}
          </div>
          <div class="drk-address-col">
            <p class="drk-section-label">Bill To</p>
            {shouldShow(client.name) && (
              <p class="drk-address-name">{client.name.value}</p>
            )}
            {shouldShow(client.company) && (
              <p class="drk-address-line">{client.company.value}</p>
            )}
            {shouldShow(client.address) && (
              <p class="drk-address-line">{client.address.value}</p>
            )}
            {shouldShow(client.email) && (
              <p class="drk-address-line">{client.email.value}</p>
            )}
          </div>
        </div>

        {/* ── Line items ── */}
        <div class="drk-items-section">
          <table class="drk-items-table">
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
                      {item.note && <div class="drk-item-note">{item.note}</div>}
                    </td>
                    <td>{qty}</td>
                    <td>{formatCurrency(rate, currency)}</td>
                    <td>{formatCurrency(qty * rate, currency)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* ── Totals ── */}
        <div class="drk-totals-section">
          <div class="drk-totals-table">
            <div class="drk-totals-row">
              <span class="drk-totals-label">Subtotal</span>
              <span class="drk-totals-amount">{formatCurrency(subtotal, currency)}</span>
            </div>
            {taxRows.map(row => (
              <div key={row.id} class="drk-totals-row">
                <span class="drk-totals-label">{row.label || 'Tax'}</span>
                <span class="drk-totals-amount">
                  {formatCurrency(getTaxAmount(row, subtotal), currency)}
                </span>
              </div>
            ))}
            <div class="drk-totals-row drk-total-final">
              <span class="drk-totals-label">Total</span>
              <span class="drk-totals-amount">{formatCurrency(total, currency)}</span>
            </div>
          </div>
        </div>

        {/* ── Footer ── */}
        {(shouldShow(footer.bankDetails) || shouldShow(footer.notes) || shouldShow(footer.terms)) && (
          <div class="drk-footer">
            {shouldShow(footer.bankDetails) && (
              <div>
                <p class="drk-footer-label">Bank Details</p>
                <p class="drk-footer-value">{footer.bankDetails.value}</p>
              </div>
            )}
            {shouldShow(footer.notes) && (
              <div>
                <p class="drk-footer-label">Notes</p>
                <p class="drk-footer-value">{footer.notes.value}</p>
              </div>
            )}
            {shouldShow(footer.terms) && (
              <div>
                <p class="drk-footer-label">Terms</p>
                <p class="drk-footer-value">{footer.terms.value}</p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  )
}
