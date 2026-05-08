import { useEffect } from 'preact/hooks'
import './fresh.css'
import { shouldShow } from '../../utils/shouldShow.js'
import { getSubtotal, getTaxAmount, getTotal } from '../../utils/calc.js'
import { formatCurrency } from '../../utils/formatCurrency.js'

export default function Fresh({ invoice }) {
  const { business, client, meta, lineItems, taxRows, footer } = invoice
  const currency = meta.currency.value
  const subtotal = getSubtotal(lineItems)
  const total = getTotal(lineItems, taxRows)

  useEffect(() => {
    const id = 'font-dm-sans'
    if (!document.getElementById(id)) {
      const link = document.createElement('link')
      link.id = id
      link.rel = 'stylesheet'
      link.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&display=swap'
      document.head.appendChild(link)
    }
  }, [])

  const hasGst = shouldShow(business.gst) || shouldShow(client.gst)
  const hasMetaDates = shouldShow(meta.issueDate) || shouldShow(meta.dueDate) || shouldShow(meta.poNumber)

  return (
    <div id="invoice-print-target" class="fresh-invoice">
      <div class="fre-card">

        {/* ── Header ── */}
        <div class="fre-header">
          <div class="fre-company-block">
            {shouldShow(business.logo) && (
              <img src={business.logo.value} alt="Logo" class="fre-logo-img" />
            )}
            {shouldShow(business.name) && (
              <p class="fre-company-name">{business.name.value}</p>
            )}
            {shouldShow(business.tagline) && (
              <p class="fre-company-tagline">{business.tagline.value}</p>
            )}
          </div>

          <div class="fre-invoice-block">
            <p class="fre-invoice-word">Invoice</p>
            {shouldShow(meta.invoiceNumber) && (
              <div class="fre-invoice-badge">{meta.invoiceNumber.value}</div>
            )}
            {hasMetaDates && (
              <div class="fre-meta-row">
                {shouldShow(meta.issueDate) && (
                  <div class="fre-meta-item">
                    <span class="fre-meta-label">Issue Date</span>
                    <span class="fre-meta-value">{meta.issueDate.value}</span>
                  </div>
                )}
                {shouldShow(meta.dueDate) && (
                  <div class="fre-meta-item">
                    <span class="fre-meta-label">Due Date</span>
                    <span class="fre-meta-value">{meta.dueDate.value}</span>
                  </div>
                )}
                {shouldShow(meta.poNumber) && (
                  <div class="fre-meta-item">
                    <span class="fre-meta-label">PO Number</span>
                    <span class="fre-meta-value">{meta.poNumber.value}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── Addresses ── */}
        <div class="fre-address-block">
          <div>
            <p class="fre-section-label">From</p>
            {shouldShow(business.name) && (
              <p class="fre-address-name">{business.name.value}</p>
            )}
            {shouldShow(business.address) && (
              <p class="fre-address-line">{business.address.value}</p>
            )}
            {shouldShow(business.email) && (
              <p class="fre-address-line">{business.email.value}</p>
            )}
            {shouldShow(business.phone) && (
              <p class="fre-address-line">{business.phone.value}</p>
            )}
            {shouldShow(business.website) && (
              <p class="fre-address-line">{business.website.value}</p>
            )}
          </div>
          <div>
            <p class="fre-section-label">Bill To</p>
            {shouldShow(client.name) && (
              <p class="fre-address-name">{client.name.value}</p>
            )}
            {shouldShow(client.company) && (
              <p class="fre-address-line">{client.company.value}</p>
            )}
            {shouldShow(client.address) && (
              <p class="fre-address-line">{client.address.value}</p>
            )}
            {shouldShow(client.email) && (
              <p class="fre-address-line">{client.email.value}</p>
            )}
          </div>
        </div>

        {/* ── GST row (only if any GST present) ── */}
        {hasGst && (
          <div class="fre-gst-row">
            {shouldShow(business.gst) && (
              <div class="fre-gst-item">
                <span class="fre-meta-label">Your GST</span>
                <span class="fre-meta-value">{business.gst.value}</span>
              </div>
            )}
            {shouldShow(client.gst) && (
              <div class="fre-gst-item">
                <span class="fre-meta-label">Client GST</span>
                <span class="fre-meta-value">{client.gst.value}</span>
              </div>
            )}
          </div>
        )}

        {/* ── Line items ── */}
        <div class="fre-items-section">
          <table class="fre-items-table">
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
                      {item.note && <div class="fre-item-note">{item.note}</div>}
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
        <div class="fre-totals-section">
          <div class="fre-totals-table">
            <div class="fre-totals-row">
              <span class="fre-totals-label">Subtotal</span>
              <span class="fre-totals-amount">{formatCurrency(subtotal, currency)}</span>
            </div>
            {taxRows.map(row => (
              <div key={row.id} class="fre-totals-row">
                <span class="fre-totals-label">{row.label || 'Tax'}</span>
                <span class="fre-totals-amount">
                  {formatCurrency(getTaxAmount(row, subtotal), currency)}
                </span>
              </div>
            ))}
            <div class="fre-totals-row fre-total-final">
              <span class="fre-totals-label">Total</span>
              <span class="fre-totals-amount">{formatCurrency(total, currency)}</span>
            </div>
          </div>
        </div>

        {/* ── Footer ── */}
        {(shouldShow(footer.bankDetails) || shouldShow(footer.notes) || shouldShow(footer.terms)) && (
          <div class="fre-footer">
            {shouldShow(footer.bankDetails) && (
              <div>
                <p class="fre-footer-label">Bank Details</p>
                <p class="fre-footer-value">{footer.bankDetails.value}</p>
              </div>
            )}
            {shouldShow(footer.notes) && (
              <div>
                <p class="fre-footer-label">Notes</p>
                <p class="fre-footer-value">{footer.notes.value}</p>
              </div>
            )}
            {shouldShow(footer.terms) && (
              <div>
                <p class="fre-footer-label">Terms</p>
                <p class="fre-footer-value">{footer.terms.value}</p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  )
}
