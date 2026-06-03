// Captures real screenshots of the running app for the marketing landing page.
// Usage: start the dev server (npm run dev) then `npm run shots`.
import puppeteer from 'puppeteer'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const BASE = process.env.SHOT_BASE || 'http://localhost:5173'
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'shots')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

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
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle2' })
  await page.waitForSelector('button')
  // Click the demo quick-fill button (uses ensureDemoAccount)
  const demoBtn = await page.evaluateHandle(() =>
    [...document.querySelectorAll('button')].find((b) => b.textContent.includes('demo@example.com')),
  )
  await demoBtn.asElement().click()

  // Wait until we're on the dashboard with seeded invoices
  await page.waitForFunction(
    () => location.pathname === '/dashboard' &&
          /INV-\d+/.test(document.querySelector('main')?.textContent || ''),
    { timeout: 30000 },
  )
  await sleep(1200)

  // ── Dashboard ──
  console.log('→ dashboard.png')
  await page.screenshot({ path: join(OUT, 'dashboard.png') })

  // ── Editor (hero shot: form + live preview) ──
  console.log('→ editor.png')
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button,a')].find((x) => x.textContent.includes('New Invoice'))
    if (b) b.click()
  })
  await page.waitForSelector('#invoice-print-target', { timeout: 30000 })
  await sleep(1500)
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
  await mobile.goto(`${BASE}/login`, { waitUntil: 'networkidle2' })
  await mobile.waitForSelector('button')
  const mDemo = await mobile.evaluateHandle(() =>
    [...document.querySelectorAll('button')].find((b) => b.textContent.includes('demo@example.com')),
  )
  await mDemo.asElement().click()
  await mobile.waitForFunction(
    () => location.pathname === '/dashboard' &&
          /INV-\d+/.test(document.querySelector('main')?.textContent || ''),
    { timeout: 30000 },
  )
  await sleep(1500)

  console.log('→ mobile-dashboard.png')
  await mobile.screenshot({ path: join(OUT, 'mobile-dashboard.png') })

  console.log('→ mobile-editor.png')
  await mobile.evaluate(() => {
    const b = [...document.querySelectorAll('button,a')].find((x) => x.textContent.includes('New Invoice'))
    if (b) b.click()
  })
  await mobile.waitForSelector('#invoice-print-target', { timeout: 30000 })
  await sleep(1500)
  await mobile.screenshot({ path: join(OUT, 'mobile-editor.png') })

  await browser.close()
  console.log('✓ shots saved to public/shots/')
}

run().catch((e) => {
  console.error('capture failed:', e)
  process.exit(1)
})
