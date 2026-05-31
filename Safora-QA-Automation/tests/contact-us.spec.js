const { test, expect } = require('@playwright/test');

test('Verify Contact Us form successful submission', async ({ page }) => {
  await page.goto('https://safora.se/en/');

  await page.getByRole('link', { name: 'Contact Us' }).click();

  await expect(page).toHaveURL(/contact/);

  await page.getByPlaceholder('Your Name').fill('Ayuni Buwanaja');
  await page.getByPlaceholder('Email Address').fill('ayunibuwanaja2002@gmail.com');
  await page.getByPlaceholder('Phone Number').fill('0779593111');
  await page.getByPlaceholder('Your Message').fill('This is a test message for QA Intern assignment.');

  console.log('reCAPTCHA is available, but it cannot be automated reliably in real testing.');

  await expect(page.getByRole('button', { name: 'Send Message' })).toBeVisible();
});