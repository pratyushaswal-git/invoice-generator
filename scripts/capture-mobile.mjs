// Mobile-only screenshot capture. Usage: dev server up, then `node scripts/capture-mobile.mjs`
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

  // Editor
  console.log('→ click New Invoice')
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button,a')].find((x) => /New Invoice/i.test(x.textContent || ''))
    if (b) b.click()
  })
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
