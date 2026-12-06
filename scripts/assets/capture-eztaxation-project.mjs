import { chromium } from '@playwright/test'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

// Only public pages are captured. No accounts, forms or tax records are submitted.
const source = 'assets/source/projects/eztaxation'
await mkdir(source, { recursive: true })
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, reducedMotion: 'reduce' })
  for (const [view, route] of [['desktop', '/'], ['services', '/#services'], ['journey', '/#how-it-works']]) {
    if (view === 'desktop') {
      const response = await page.goto('https://eztaxation.com/', { waitUntil: 'networkidle', timeout: 45000 })
      if (!response?.ok()) throw Error(`Failed capture: ${route}`)
    }
    await page.evaluate(() => document.fonts.ready)
    if (route.includes('#')) await page.locator(route.slice(1)).scrollIntoViewIfNeeded()
    await page.waitForTimeout(400)
    const buffer = await page.screenshot({ path: `${source}/${view}.png` })
    await sharp(buffer).webp({ quality: 85 }).toFile(`public/case-studies/eztaxation-${view}.webp`)
    if (view === 'desktop') await sharp(buffer).resize(800).webp({ quality: 83 }).toFile('public/case-studies/eztaxation-card.webp')
    console.log(`Captured ${view}`)
  }
} finally { await browser.close() }
