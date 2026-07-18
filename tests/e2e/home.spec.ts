import { expect, test } from '@playwright/test'

test('home renders with Tailwind CSS and updates the counter', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Vue 3 Template' })).toBeVisible()
  await expect(page.locator('main')).toHaveCSS('display', 'grid')
  await expect(page.getByTestId('starter-card')).toHaveCSS('background-color', /rgb/u)

  const counter = page.getByRole('button', { name: 'Count is 0' })
  await counter.click()

  await expect(page.getByRole('button', { name: 'Count is 1' })).toBeVisible()
})
