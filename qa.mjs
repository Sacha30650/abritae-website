import { chromium } from 'playwright'
const browser = await chromium.launch({ headless: true })
for (const [name, width, height] of [['desktop',1440,1000],['mobile',390,844]]) {
  const page = await browser.newPage({ viewport: { width, height } })
  const errors = []
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', e => errors.push(e.message))
  await page.goto('http://127.0.0.1:5173/abritae-website/', { waitUntil: 'networkidle' })
  const report = await page.evaluate(() => {
    const all = [...document.querySelectorAll('body *')]
    const overflow = all.filter(el => {
      const r = el.getBoundingClientRect()
      return r.right > document.documentElement.clientWidth + 2 || r.left < -2
    }).map(el => `${el.tagName}.${el.className}`).slice(0, 15)
    const smallTargets = [...document.querySelectorAll('button,a.button,a.nav-cta')].filter(el => {
      const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.height < 40
    }).map(el => `${el.tagName}.${el.className}:${Math.round(el.getBoundingClientRect().height)}`)
    const h1 = document.querySelector('h1')?.getBoundingClientRect()
    const cta = document.querySelector('.hero-actions')?.getBoundingClientRect()
    return {
      title: document.title,
      bodyWidth: document.body.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
      overflow,
      smallTargets,
      heroH1Bottom: Math.round(h1?.bottom || 0),
      heroCtaBottom: Math.round(cta?.bottom || 0),
      totalHeight: document.body.scrollHeight,
      icons: [...document.querySelectorAll('svg')].filter(e => { const r=e.getBoundingClientRect(); return r.width < 6 || r.height < 6 }).length,
    }
  })
  if (name === 'mobile') {
    await page.click('.menu-button')
    report.mobileMenuVisible = await page.locator('.nav-links').isVisible()
  }
  await page.click('.audience-toggle button:nth-child(2)')
  report.proOfferVisible = await page.locator('.pro-offer').isVisible()
  await page.click('.faq-list article:nth-child(2) button')
  report.faqOpened = await page.locator('.faq-list article:nth-child(2)').evaluate(e => e.classList.contains('open'))
  report.consoleErrors = errors
  console.log(name, JSON.stringify(report, null, 2))
  await page.close()
}
await browser.close()
