import { expect, test } from '@playwright/test'

test('navigates between routes and keeps the Pinia counter state', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Vue 3 Template' })).toBeVisible()
  await expect(page.locator('main')).toHaveCSS('display', 'grid')
  await expect(page.getByTestId('starter-card')).toHaveCSS('background-color', /rgb/u)

  const counter = page.getByRole('button', { name: 'Count is 0' })
  await counter.click()

  await expect(page.getByRole('button', { name: 'Count is 1' })).toBeVisible()

  await page.getByRole('link', { name: 'About', exact: true }).click()

  await expect(page).toHaveURL('/about')
  await expect(page.getByRole('heading', { name: 'About this template' })).toBeVisible()

  await page.getByRole('link', { name: 'Back to home' }).click()

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('button', { name: 'Count is 1' })).toBeVisible()
})
