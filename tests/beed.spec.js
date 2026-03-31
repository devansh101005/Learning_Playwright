const { test, expect } = require('@playwright/test');

// test('see all network calls', async ({ page }) => {

//   page.on('request', request => {
//     console.log( request.method(), request.url());
//   });

//   await page.goto('https://beeducated.co.in');

// });

test('mock announcements api', async ({ page }) => {

  await page.route('**/announcements/latest', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        data: [
          { title: 'FAKE ANNOUNCEMENT' }
        ]
      })
    });
  });

  await page.goto('https://beeducated.co.in');

  await expect(page.getByText('FAKE ANNOUNCEMENT')).toBeVisible();

});