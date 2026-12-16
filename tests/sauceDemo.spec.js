import { test, expect } from '@playwright/test';

test('swag login', async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  // Expect a title "to contain" a substring.

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
});

test.only("facebook login", async ({ page }) => {
  await page.goto("https://www.facebook.com/");

  // Expect a title "to contain" a substring.

  await page.getByRole('textbox', { name: 'Email address or mobile number' }).click();
  await page.getByRole('textbox', { name: 'Email address or mobile number' }).fill('Rushikesh');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Rushi@123');
  await page.getByRole('button', { name: 'Log in' }).click();



});