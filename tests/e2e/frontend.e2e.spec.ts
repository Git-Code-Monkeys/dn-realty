import { expect, Page, test } from '@playwright/test'

test.describe('Frontend', () => {
  let page: Page

  test.beforeAll(async ({ browser }, testInfo) => {
    const context = await browser.newContext()
    page = await context.newPage()
  })

  test('can go on homepage', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveTitle(/DN Realty/)

    const heading = page.locator('h1').first()

    await expect(heading).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Latest listings' })).toBeVisible()
  })
})
