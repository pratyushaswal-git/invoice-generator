// Captures real screenshots of the running app for the marketing landing page.
// Usage: start the dev server (npm run dev) then `npm run shots`.
import puppeteer from 'puppeteer'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const BASE = process.env.SHOT_BASE || 'http://localhost:5173'
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'shots')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// Open the seeded INV-001 invoice (rich Premium-templated, NexaSync client).
// Returns true if a matching row was found and clicked.
function clickSeededInvoiceRow() {
  // Search any row containing "NexaSync" and find an "Open" affordance inside.
  const candidates = [...document.querySelectorAll('tr, [role="row"], li, a, button')]
  // First look for a row whose text mentions NexaSync, then find an Open button/link inside.
  const row = candidates.find((el) =>
    el.tagName === 'TR' && /nexasync/i.test(el.textContent || '')
  )
  if (row) {
    const open = [...row.querySelectorAll('button, a')]
      .find((el) => /open/i.test(el.textContent || ''))
    if (open) { open.click(); return true }
    // Otherwise click the row itself
    row.click(); return true
  }
  // Fallback: an Open button whose nearest row mentions NexaSync
  const openBtn = [...document.querySelectorAll('button, a')]
    .find((el) => /open/i.test(el.textContent || '') &&
                  /nexasync/i.test(el.closest('tr, li, [role="row"]')?.textContent || ''))
  if (openBtn) { openBtn.click(); return true }
  // Final fallback: click any link/button containing "NexaSync" (card view)
  const cardLink = [...document.querySelectorAll('a, button')]
    .find((el) => /nexasync/i.test(el.textContent || ''))
  if (cardLink) { cardLink.click(); return true }
  return false
}

async function run() {
  await mkdir(OUT, { recursive: true })
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  })
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 })

  // ── Sign in via the demo account (auto-provisions + seeds) ──
  console.log('→ login')
  await page.goto(`${BASE}/login`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('button', { timeout: 15000 })
  await sleep(800)
  // Click the demo quick-fill button (uses ensureDemoAccount) — in-page click
  // is more reliable than puppeteer's mouse simulation here.
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('demo@example.com'))
    if (b) b.click()
  })

  // Wait until we're on the dashboard with seeded invoices
  await page.waitForFunction(
    () => location.pathname === '/dashboard',
    { timeout: 60000 },
  )
  await page.waitForFunction(
    () => /NexaSync/i.test(document.querySelector('main')?.textContent || ''),
    { timeout: 30000 },
  )
  await sleep(1500)

  // ── Dashboard ──
  console.log('→ dashboard.png')
  await page.screenshot({ path: join(OUT, 'dashboard.png') })

  // ── Editor (hero shot: form + live preview) ──
  // Open the seeded INV-001 (rich Premium-templated invoice with NexaSync client,
  // 4 line items, CGST+SGST, bank/notes/terms) so the screenshots show a fully
  // populated invoice — NOT a blank "New Invoice" scaffold.
  console.log('→ editor.png (opening seeded INV-001)')
  // Inject the helper into the page context and call it.
  await page.evaluate(`(${clickSeededInvoiceRow.toString()})()`)
  await page.waitForSelector('#invoice-print-target', { timeout: 30000 })
  await sleep(1800)
  await page.screenshot({ path: join(OUT, 'editor.png') })

  // ── Each template (clipped to the invoice) ──
  const templates = [
    ['Clean', 'minimal'],
    ['Fresh', 'fresh'],
    ['Dark', 'dark'],
    ['Premium', 'premium'],
  ]
  for (const [label, key] of templates) {
    console.log(`→ template-${key}.png`)
    await page.evaluate(() => {
      const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Change design'))
      if (b) b.click()
    })
    await sleep(300)
    await page.evaluate((lbl) => {
      const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === lbl)
      if (b) b.click()
    }, label)
    await sleep(1400)
    const el = await page.$('#invoice-print-target')
    await el.screenshot({ path: join(OUT, `template-${key}.png`) })
  }

  // ── Mobile shots ──
  const mobile = await browser.newPage()
  await mobile.setViewport({ width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true })

  console.log('→ login (mobile)')
  await mobile.goto(`${BASE}/login`, { waitUntil: 'domcontentloaded' })
  await mobile.waitForSelector('button', { timeout: 15000 })
  await sleep(800)
  await mobile.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('demo@example.com'))
    if (b) b.click()
  })
  await mobile.waitForFunction(
    () => location.pathname === '/dashboard',
    { timeout: 60000 },
  )
  await mobile.waitForFunction(
    () => /NexaSync/i.test(document.querySelector('main')?.textContent || ''),
    { timeout: 30000 },
  )
  await sleep(1800)

  console.log('→ mobile-dashboard.png')
  await mobile.screenshot({ path: join(OUT, 'mobile-dashboard.png') })

  console.log('→ mobile-editor.png (opening seeded INV-001)')
  await mobile.evaluate(`(${clickSeededInvoiceRow.toString()})()`)
  await mobile.waitForSelector('#invoice-print-target', { timeout: 30000 })
  await sleep(1800)
  await mobile.screenshot({ path: join(OUT, 'mobile-editor.png') })

  await browser.close()
  console.log('✓ shots saved to public/shots/')
}

run().catch((e) => {
  console.error('capture failed:', e)
  process.exit(1)
})
