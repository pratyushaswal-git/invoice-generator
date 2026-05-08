import './premium.css'
import { shouldShow } from '../../utils/shouldShow.js'
import { getSubtotal, getTaxAmount, getTotal } from '../../utils/calc.js'
import { formatCurrency } from '../../utils/formatCurrency.js'

export default function Premium({ invoice }) {
  const { business, client, meta, lineItems, taxRows, footer } = invoice
  const currency = meta.currency.value
  const subtotal = getSubtotal(lineItems)
  const total = getTotal(lineItems, taxRows)

  const initials = (business.name.value || '?')
    .split(' ')
    .filter(Boolean)
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div id="invoice-print-target" class="premium-invoice">

      {/* Gold top bar */}
      <div class="prem-top-bar" />

      {/* ── Header ── */}
      <div class="prem-header">
        <div class="prem-header-top">

          {/* Left: logo + company */}
          <div class="prem-company-block">
            {shouldShow(business.logo) ? (
              <img src={business.logo.value} alt="Logo" class="prem-logo-img" />
            ) : (
              <div class="prem-initials-box">{initials}</div>
            )}
            <div>
              {shouldShow(business.name) && (
                <p class="prem-company-name">{business.name.value}</p>
              )}
              {shouldShow(business.tagline) && (
                <p class="prem-company-tagline">{business.tagline.value}</p>
              )}
            </div>
          </div>

          {/* Right: Invoice title */}
          <div class="prem-invoice-title-block">
            <p class="prem-invoice-word">Invoice</p>
            {shouldShow(meta.invoiceNumber) && (
              <p class="prem-invoice-number">{meta.invoiceNumber.value}</p>
            )}
          </div>
        </div>

        {/* Meta row: dates left, GST right */}
        <div class="prem-header-meta">
          <div class="prem-header-dates">
            {shouldShow(meta.issueDate) && (
              <div class="prem-meta-item">
                <span class="prem-meta-label">Issue Date</span>
                <span class="prem-meta-value">{meta.issueDate.value}</span>
              </div>
            )}
            {shouldShow(meta.dueDate) && (
              <div class="prem-meta-item">
                <span class="prem-meta-label">Due Date</span>
                <span class="prem-meta-value">{meta.dueDate.value}</span>
              </div>
            )}
            {shouldShow(meta.poNumber) && (
              <div class="prem-meta-item">
                <span class="prem-meta-label">PO Number</span>
                <span class="prem-meta-value">{meta.poNumber.value}</span>
              </div>
            )}
          </div>
          {shouldShow(business.gst) && (
            <div class="prem-meta-item-right">
              <span class="prem-meta-label">GST / Tax No.</span>
              <span class="prem-meta-value">{business.gst.value}</span>
            </div>
          )}
        </div>
      </div>

      {/* ── Addresses ── */}
      <div class="prem-address-block">
        <div class="prem-address-col">
          <p class="prem-address-label">From</p>
          {shouldShow(business.name) && (
            <p class="prem-address-name">{business.name.value}</p>
          )}
          {shouldShow(business.address) && (
            <p class="prem-address-line">{business.address.value}</p>
          )}
          {shouldShow(business.email) && (
            <p class="prem-address-line">{business.email.value}</p>
          )}
          {shouldShow(business.phone) && (
            <p class="prem-address-line">{business.phone.value}</p>
          )}
          {shouldShow(business.website) && (
            <p class="prem-address-line">{business.website.value}</p>
          )}
        </div>
        <div class="prem-address-col">
          <p class="prem-address-label">Bill To</p>
          {shouldShow(client.name) && (
            <p class="prem-address-name">{client.name.value}</p>
          )}
          {shouldShow(client.company) && (
            <p class="prem-address-line">{client.company.value}</p>
          )}
          {shouldShow(client.address) && (
            <p class="prem-address-line">{client.address.value}</p>
          )}
          {shouldShow(client.gst) && (
            <p class="prem-address-line">GST: {client.gst.value}</p>
          )}
          {shouldShow(client.email) && (
            <p class="prem-address-line">{client.email.value}</p>
          )}
        </div>
      </div>

      {/* ── Line items ── */}
      <div class="prem-items-section">
        <table class="prem-items-table">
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
                    {item.note && <div class="prem-item-note">{item.note}</div>}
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
      <div class="prem-totals-section">
        <div class="prem-totals-table">
          <div class="prem-totals-row">
            <span class="prem-totals-label">Subtotal</span>
            <span class="prem-totals-amount">{formatCurrency(subtotal, currency)}</span>
          </div>
          {taxRows.map(row => (
            <div key={row.id} class="prem-totals-row">
              <span class="prem-totals-label">{row.label || 'Tax'}</span>
              <span class="prem-totals-amount">
                {formatCurrency(getTaxAmount(row, subtotal), currency)}
              </span>
            </div>
          ))}
          <div class="prem-totals-row prem-total-final">
            <span class="prem-totals-label">Total</span>
            <span class="prem-totals-amount">{formatCurrency(total, currency)}</span>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      {(shouldShow(footer.bankDetails) || shouldShow(footer.notes) || shouldShow(footer.terms)) && (
        <div class="prem-footer">
          {shouldShow(footer.bankDetails) && (
            <div>
              <p class="prem-footer-label">Bank Details</p>
              <p class="prem-footer-value">{footer.bankDetails.value}</p>
            </div>
          )}
          {shouldShow(footer.notes) && (
            <div>
              <p class="prem-footer-label">Notes</p>
              <p class="prem-footer-value">{footer.notes.value}</p>
            </div>
          )}
          {shouldShow(footer.terms) && (
            <div>
              <p class="prem-footer-label">Terms</p>
              <p class="prem-footer-value">{footer.terms.value}</p>
            </div>
          )}
        </div>
      )}

    </div>
  )
}
