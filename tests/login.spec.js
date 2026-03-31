const { test, expect } = require('@playwright/test');


await page.route('**/api/**', route => {
  route.fulfill({
    status: 200,
    body: JSON.stringify({ message: 'fake data' })
  });
});

test('click and verify', async ({ page }) => {
  await page.goto('https://beeducated.co.in');

  // Check heading exists
  await page.getByRole('button', { name: 'Profile' }).click();
  //await expect(page.getByRole('heading',{name: 'Our Programs'})).toBeVisible();
  //await expect(page.getByRole('heading',{level:1})).toBeVisible();
  const aboutLink=(page.getByRole('link',{name:'About',exact:true}));

  await expect(aboutLink).toBeVisible();
  await aboutLink.click();

  await expect(page).toHaveURL(/about/);
  await expect(page.getByText('Fake User')).toBeVisible();
  // Take screenshot
  //await page.screenshot({ path: 'example2.png' });
});