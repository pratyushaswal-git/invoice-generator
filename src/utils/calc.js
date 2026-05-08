export const getSubtotal = (lineItems) =>
  lineItems.reduce((sum, item) => {
    const qty  = parseFloat(item.qty)  || 0
    const rate = parseFloat(item.rate) || 0
    return sum + qty * rate
  }, 0)

export const getTaxAmount = (taxRow, subtotal) => {
  const val = parseFloat(taxRow.value) || 0
  if (taxRow.type === 'percent') return (subtotal * val) / 100
  if (taxRow.type === 'fixed')   return val
  return 0
}

export const getTotal = (lineItems, taxRows) => {
  const subtotal = getSubtotal(lineItems)
  const taxes    = taxRows.reduce((sum, row) => sum + getTaxAmount(row, subtotal), 0)
  return subtotal + taxes
}
