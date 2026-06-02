import { collection, getCountFromServer, writeBatch, doc, setDoc } from 'firebase/firestore'
import { db } from './firebase.js'

export const SEED_PROFILE = {
  logo:    { value: null,                       visible: true },
  name:    { value: 'Meridian Creative Co.',    visible: true },
  tagline: { value: 'Design & Strategy Studio', visible: true },
  address: { value: '402, Maker Chambers V\nNariman Point\nMumbai — 400021\nMaharashtra, India', visible: true },
  gst:     { value: '27AAACM1234K1ZP',          visible: true },
  email:   { value: 'hello@meridiancreative.in', visible: true },
  phone:   { value: '+91 98200 12345',           visible: true },
  website: { value: 'www.meridiancreative.in',   visible: true },
}

const SEED_INVOICES = [
  {
    invoiceNumber: 'INV-001',
    clientName:    'NexaSync Technologies Pvt. Ltd.',
    status:        'paid',
    createdAt:     '2024-03-01T09:00:00Z',
    updatedAt:     '2024-03-15T11:00:00Z',
    data: {
      template: 'premium',
      business: SEED_PROFILE,
      client: {
        name:    { value: 'Priya Venkataraman',              visible: true },
        company: { value: 'NexaSync Technologies Pvt. Ltd.', visible: true },
        address: { value: 'Prestige Tech Park, Tower B\nSarjapur Road\nBengaluru — 560103\nKarnataka, India', visible: true },
        gst:     { value: '29AABCN5678P1ZK',                 visible: true },
        email:   { value: 'priya.v@nexasync.io',             visible: true },
      },
      meta: {
        invoiceNumber: { value: 'INV-001',     visible: true },
        issueDate:     { value: '2024-03-01',  visible: true },
        dueDate:       { value: '2024-04-01',  visible: true },
        currency:      { value: '₹',           visible: true },
        poNumber:      { value: 'PO-2024-119', visible: true },
      },
      lineItems: [
        { id: 'li-1', description: 'Brand Identity Design',
          note: 'Logo, wordmark, icon set + usage guidelines',
          qty: '1', rate: '45000' },
        { id: 'li-2', description: 'Website UI Design',
          note: '5 pages — desktop & mobile responsive',
          qty: '1', rate: '65000' },
        { id: 'li-3', description: 'Social Media Templates',
          note: '20 post templates, 3 story templates (Figma source files)',
          qty: '1', rate: '18000' },
        { id: 'li-4', description: 'Brand Guidelines Document',
          note: "Typography, colour system, dos & don'ts — 28pp PDF",
          qty: '1', rate: '12000' },
      ],
      taxRows: [
        { id: 'tr-1', label: 'CGST @ 9%', type: 'percent', value: '9' },
        { id: 'tr-2', label: 'SGST @ 9%', type: 'percent', value: '9' },
      ],
      footer: {
        bankDetails: { value: 'HDFC Bank\nA/C: 5020 0123 4567\nIFSC: HDFC0001234\nBranch: Nariman Point, Mumbai', visible: true },
        notes:       { value: 'Payment due within 30 days of invoice date. Late payments may attract 2% monthly interest.', visible: true },
        terms:       { value: 'This is a computer-generated invoice. No signature required. Subject to Mumbai jurisdiction.', visible: true },
      },
    },
  },
  {
    invoiceNumber: 'INV-002',
    clientName:    'Vertex Solutions LLP',
    status:        'unpaid',
    createdAt:     '2024-04-10T10:00:00Z',
    updatedAt:     '2024-04-10T10:00:00Z',
    data: {
      template: 'fresh',
      business: SEED_PROFILE,
      client: {
        name:    { value: 'Arjun Mehta',         visible: true },
        company: { value: 'Vertex Solutions LLP', visible: true },
        address: { value: '14th Floor, One BKC\nBandra Kurla Complex\nMumbai — 400051\nMaharashtra, India', visible: true },
        gst:     { value: '27AABFV4321Q1ZM',      visible: true },
        email:   { value: 'arjun@vertexsol.com',  visible: true },
      },
      meta: {
        invoiceNumber: { value: 'INV-002',    visible: true },
        issueDate:     { value: '2024-04-10', visible: true },
        dueDate:       { value: '2024-05-10', visible: true },
        currency:      { value: '₹',          visible: true },
        poNumber:      { value: '',            visible: false },
      },
      lineItems: [
        { id: 'li-1', description: 'Website Redesign — UX Research & Audit',
          note: 'Heuristic evaluation, user flows, competitor analysis',
          qty: '1', rate: '28000' },
        { id: 'li-2', description: 'Wireframes & Prototype',
          note: 'Low + high fidelity wireframes for 8 screens, Figma prototype',
          qty: '1', rate: '35000' },
        { id: 'li-3', description: 'UI Design — Final Screens',
          note: '8 screens, 2 breakpoints each, developer handoff included',
          qty: '1', rate: '42000' },
      ],
      taxRows: [
        { id: 'tr-1', label: 'CGST @ 9%', type: 'percent', value: '9' },
        { id: 'tr-2', label: 'SGST @ 9%', type: 'percent', value: '9' },
      ],
      footer: {
        bankDetails: { value: 'HDFC Bank\nA/C: 5020 0123 4567\nIFSC: HDFC0001234\nBranch: Nariman Point, Mumbai', visible: true },
        notes:       { value: 'Kindly process payment before the due date. UPI: hello@meridiancreative', visible: true },
        terms:       { value: 'All deliverables remain property of Meridian Creative Co. until full payment is received.', visible: true },
      },
    },
  },
]

// Seed a user's Firestore tree with sample profile + invoices, but only if they
// have no invoices yet (idempotent). Called after signup / demo auto-provision.
export async function seedForUser(uid) {
  const invoicesCol = collection(db, 'users', uid, 'invoices')
  const countSnap = await getCountFromServer(invoicesCol)
  if (countSnap.data().count > 0) return

  // Profile doc
  await setDoc(
    doc(db, 'users', uid),
    { profile: SEED_PROFILE, createdAt: new Date().toISOString() },
    { merge: true },
  )

  // Invoices (batched)
  const batch = writeBatch(db)
  SEED_INVOICES.forEach((inv) => {
    batch.set(doc(invoicesCol), inv)
  })
  await batch.commit()

  // Signal the dashboard that data was just seeded, so it can retry its first
  // query while Firestore's ordered-query index catches up to these writes
  // (newly-created collections have a brief read-after-write propagation lag).
  try { sessionStorage.setItem('just_seeded', '1') } catch (_) { /* ignore */ }
}
