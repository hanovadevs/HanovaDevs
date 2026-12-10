import { test, expect } from '@playwright/test'
import { engineeringAreas } from '../../src/data/engineeringAreas.js'

test('homepage product previews and engineering directory fit and lead to the right pages', async ({ page, context }) => {
  await context.addCookies([{ name: 'hanova_consent', value: encodeURIComponent(JSON.stringify({ version: 1, analytics: false })), url: 'http://127.0.0.1:5173' }])
  await page.goto('/')
  const products = page.locator('#products-teaser')
  const cards = products.locator('article')
  await expect(cards).toHaveCount(4)
  await expect(products.getByRole('link', { name: 'Preview Omnai Browser' })).toHaveAttribute('href', '/products/omnai')
  await expect(products.getByRole('link', { name: 'Microsoft Store', exact: true })).toHaveAttribute('href', /^https:\/\/apps\.microsoft\.com\//)
  for (const card of await cards.all()) {
    const image = card.getByRole('img')
    await image.scrollIntoViewIfNeeded()
    expect(await image.evaluate(async el => { await el.decode(); return el.naturalWidth })).toBeGreaterThan(0)
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  const tech = page.locator('#home-technology')
  await expect(tech.getByRole('heading', { level: 3 })).toHaveText(engineeringAreas.map(area => area.name))
  await tech.getByRole('link', { name: 'Explore our engineering approach' }).click()
  await expect(page).toHaveURL(/\/stack$/)
  await page.getByRole('searchbox').fill('PostgreSQL')
  await expect(page.getByRole('status')).toHaveText('1 areas shown')
  await expect(page.getByRole('heading', { name: 'PostgreSQL' })).toBeVisible()
})
