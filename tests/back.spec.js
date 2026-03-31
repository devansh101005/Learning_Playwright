const { test, expect } = require('@playwright/test');

test('amazon navigation test', async ({ page }) => {
  await page.goto('https://amazon.in');

  const giftLink = page.getByRole('link', { name: 'Mobiles' });

  await expect(giftLink).toBeVisible();
  await giftLink.click();

  await expect(page).toHaveURL(/mobile-phones/);
});