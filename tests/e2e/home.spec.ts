import { expect, test } from '@playwright/test'

test('home renders and updates the counter', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Get started' })).toBeVisible()

  const counter = page.getByRole('button', { name: 'Count is 0' })
  await counter.click()

  await expect(page.getByRole('button', { name: 'Count is 1' })).toBeVisible()
})
