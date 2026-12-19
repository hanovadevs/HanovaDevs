import { expect, test } from '@playwright/test'
import { deskCapsule } from '../../src/data/deskcapsule.js'

test('DeskCapsule can be found, understood, and downloaded from the product catalog', async ({ page }) => {
  await page.goto('/products')
  await page.getByRole('button', { name: 'Essential only', exact: true }).click()
  await page.getByRole('link', { name: 'Explore DeskCapsule', exact: true }).click()
  await expect(page).toHaveURL(deskCapsule.path)
  await expect(page.getByRole('heading', { name: /Leave work.*Return to it/, level: 1 })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'DeskCapsule sections' })).toBeInViewport()

  await page.getByRole('link', { name: 'See how it works', exact: true }).click()
  const capture = page.getByRole('tab', { name: /Capture/ })
  await expect(capture).toHaveAttribute('aria-selected', 'true')
  await capture.focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tab', { name: /Arrange/ })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel').getByRole('img')).toHaveAttribute('src', deskCapsule.screenshots.library.src)
  await page.keyboard.press('End')
  await expect(page.getByRole('tab', { name: /Review/ })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel').getByRole('img')).toHaveAttribute('src', '/products/deskcapsule/details.webp')
  await expect(page.getByRole('tabpanel')).toContainText('destination display')

  await page.getByRole('link', { name: 'Download for Windows', exact: true }).click()
  await expect(page).toHaveURL(/#download$/)
  const download = page.getByRole('link', { name: 'Download Windows installer' })
  await expect(download).toHaveAttribute('href', deskCapsule.downloadUrl)
  await expect(page.getByRole('navigation', { name: 'DeskCapsule sections' }).getByRole('link', { name: 'Download', exact: true })).toHaveAttribute('aria-current', 'location')

  const question = page.getByText('Does DeskCapsule recover unsaved work or browser tabs?', { exact: true })
  await question.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText(/does not recover unsaved edits/)).toBeVisible()

  expect(await page.locator('main .dc-detail').evaluate(element =>
    [...element.querySelectorAll('h1, h2, p, a, img')].every(node =>
      node.clientWidth === 0 || node.scrollWidth <= node.clientWidth + 1
    )
  )).toBe(true)
})
