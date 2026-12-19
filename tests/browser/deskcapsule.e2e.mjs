import { expect, test } from '@playwright/test'
import { deskCapsule } from '../../src/data/deskcapsule.js'

test('DeskCapsule can be found, understood, and downloaded from the product catalog', async ({ page }) => {
  await page.goto('/products')
  await page.getByRole('button', { name: 'Essential only', exact: true }).click()
  await page.getByRole('link', { name: 'Explore DeskCapsule', exact: true }).click()
  await expect(page).toHaveURL(deskCapsule.path)
  const heading = page.getByRole('heading', { name: 'DeskCapsule.', level: 1, exact: true })
  await expect(heading).toBeVisible()
  await expect.poll(() => heading.evaluate(node => {
    const range = document.createRange()
    range.selectNodeContents(node)
    return new Set([...range.getClientRects()].map(rect => rect.top)).size
  })).toBe(1)
  const back = page.getByRole('link', { name: 'All HanovaDevs products' })
  await expect(back).toBeInViewport()
  await back.click({ trial: true })

  for (const shot of Object.values(deskCapsule.screenshots)) {
    const image = page.getByRole('img', { name: shot.alt })
    await image.scrollIntoViewIfNeeded()
    await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true)
  }

  await page.getByRole('link', { name: 'Download for Windows', exact: true }).click()
  await expect(page).toHaveURL(/#download$/)
  const download = page.getByRole('link', { name: 'Download on Google Drive' })
  await expect(download).toHaveAttribute('href', deskCapsule.downloadUrl)
  await expect(download).toBeInViewport()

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
