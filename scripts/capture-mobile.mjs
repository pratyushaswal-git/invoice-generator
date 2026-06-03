// Mobile-only screenshot capture. Usage: dev server up, then `node scripts/capture-mobile.mjs`
import puppeteer from 'puppeteer'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const BASE = process.env.SHOT_BASE || 'http://localhost:5173'
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'shots')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

function clickSeededInvoiceRow() {
  const candidates = [...document.querySelectorAll('tr, [role="row"], li, a, button')]
  const row = candidates.find((el) =>
    el.tagName === 'TR' && /nexasync/i.test(el.textContent || '')
  )
  if (row) {
    const open = [...row.querySelectorAll('button, a')]
      .find((el) => /open/i.test(el.textContent || ''))
    if (open) { open.click(); return true }
    row.click(); return true
  }
  const openBtn = [...document.querySelectorAll('button, a')]
    .find((el) => /open/i.test(el.textContent || '') &&
                  /nexasync/i.test(el.closest('tr, li, [role="row"]')?.textContent || ''))
  if (openBtn) { openBtn.click(); return true }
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
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true })

  console.log('→ goto /login')
  await page.goto(`${BASE}/login`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('button', { timeout: 15000 })
  await sleep(800)

  console.log('→ click demo')
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('demo@example.com'))
    if (b) b.click()
  })

  // Wait until path becomes /dashboard
  try {
    await page.waitForFunction(() => location.pathname === '/dashboard', { timeout: 45000 })
    console.log('→ on dashboard')
  } catch (e) {
    const url = page.url()
    console.log('→ still at', url, '— will screenshot whatever is here')
  }
  await sleep(2500)

  console.log('→ mobile-dashboard.png')
  await page.screenshot({ path: join(OUT, 'mobile-dashboard.png') })

  // Editor — open the seeded INV-001 (rich Premium-templated invoice)
  console.log('→ open seeded INV-001')
  await page.evaluate(`(${clickSeededInvoiceRow.toString()})()`)
  try {
    await page.waitForSelector('#invoice-print-target', { timeout: 30000 })
  } catch {
    console.log('→ editor selector not found, screenshotting anyway')
  }
  await sleep(2000)
  console.log('→ mobile-editor.png')
  await page.screenshot({ path: join(OUT, 'mobile-editor.png') })

  await browser.close()
  console.log('✓ mobile shots saved')
}

run().catch((e) => {
  console.error('capture failed:', e)
  process.exit(1)
})
