export const initialState = {

  template: 'premium',

  business: {
    logo:    { value: null, visible: true },
    name:    { value: '', visible: true },
    tagline: { value: '', visible: true },
    address: { value: '', visible: true },
    gst:     { value: '', visible: true },
    email:   { value: '', visible: true },
    phone:   { value: '', visible: true },
    website: { value: '', visible: true },
  },

  client: {
    name:    { value: '', visible: true },
    company: { value: '', visible: true },
    address: { value: '', visible: true },
    gst:     { value: '', visible: true },
    email:   { value: '', visible: true },
  },

  meta: {
    invoiceNumber: { value: 'INV-001', visible: true },
    issueDate:     { value: '', visible: true },
    dueDate:       { value: '', visible: true },
    currency:      { value: '₹', visible: true },
    poNumber:      { value: '', visible: true },
  },

  lineItems: [
    { id: 'li-1', description: '', note: '', qty: '1', rate: '' }
  ],

  taxRows: [
    { id: 'tr-1', label: 'CGST @ 9%',  type: 'percent', value: '9' },
    { id: 'tr-2', label: 'SGST @ 9%',  type: 'percent', value: '9' },
  ],

  footer: {
    bankDetails: { value: '', visible: true },
    notes:       { value: '', visible: true },
    terms:       { value: '', visible: true },
  },

}
