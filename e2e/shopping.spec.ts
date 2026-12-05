import { test, expect } from '@playwright/test'

test('a product can be added to the cart from its page', async ({ page }) => {
  await page.goto('/shop')

  // Open the first product card
  await page.locator('a[href^="/products/"]').first().click()

  await page.getByRole('button', { name: /add to cart/i }).click()

  // The cart link in the header shows the count badge
  await page.goto('/cart')
  await expect(page.getByRole('heading', { level: 1, name: 'Shopping Cart' })).toBeVisible()
  await expect(page.getByText(/1 item/i).first()).toBeVisible()
})