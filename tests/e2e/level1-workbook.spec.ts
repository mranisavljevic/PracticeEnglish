import { test, expect } from '@playwright/test'

test('Level 1 Workbook: home → book → unit → play in ≤3 taps; Continue returns to it', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /English in Action 1: Workbook/ }).click()
  await page.getByRole('link', { name: /Unit 0: Welcome Unit/ }).click()
  await page.getByRole('link', { name: /Track 2/ }).click()
  await expect(page).toHaveURL(/\/b\/level-1-workbook\/u\/unit-0\/t\/track-2$/)
  await page.getByRole('button', { name: 'Play', exact: true }).click()

  await page.goto('/')
  const card = page.getByRole('link', { name: /continue/i })
  await expect(card).toBeVisible()
  await card.click()
  await expect(page).toHaveURL(/\/b\/level-1-workbook\/u\/unit-0\/t\/track-2$/)
})
