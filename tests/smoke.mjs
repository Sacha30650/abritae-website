import { chromium } from 'playwright'

const browser = await chromium.launch({ headless: true })
const errors = []
const testUrl = process.env.TEST_URL || 'http://127.0.0.1:4173/abritae-website/'

for (const viewport of [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height }, deviceScaleFactor: 1 })
  page.on('console', msg => { if (msg.type() === 'error') errors.push(`${viewport.name}: ${msg.text()}`) })
  page.on('pageerror', err => errors.push(`${viewport.name}: ${err.message}`))
  await page.goto(testUrl, { waitUntil: 'networkidle' })
  if (!await page.title().then(t => t.includes('Abritae'))) throw new Error('Invalid title')
  if (!await page.locator('h1').filter({ hasText: 'Votre vie numérique' }).isVisible()) throw new Error('Hero missing')
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  if (overflow > 2) throw new Error(`${viewport.name}: horizontal overflow ${overflow}px`)
  if (viewport.name === 'desktop') {
    await page.getByRole('button', { name: 'Professionnels' }).click()
    if (!await page.getByText('149 €', { exact: true }).isVisible()) throw new Error('Pro pricing toggle failed')
    await page.locator('.faq-list article').first().getByRole('button').click()
    await page.locator('.faq-list article').nth(1).getByRole('button').click()
    if (!await page.locator('.faq-list article').nth(1).getAttribute('class').then(c => c?.includes('open'))) throw new Error('FAQ interaction failed')
  } else {
    await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
    if (!await page.locator('.nav-links.open').isVisible()) throw new Error('Mobile menu failed')
    await page.locator('.nav-links a[href="#offres"]').click()
  }
  await page.screenshot({ path: `/root/abritae-website/preview-${viewport.name}.png`, fullPage: true })
  console.log(`${viewport.name}: OK, full height ${await page.evaluate(() => document.documentElement.scrollHeight)}px`)
  await page.close()
}

await browser.close()
if (errors.length) throw new Error(`Browser errors:\n${errors.join('\n')}`)
console.log('console/page errors: none')
