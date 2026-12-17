const { test, expect } = require("@playwright/test");

test.describe("SauceDemo Login Tests", () => {
  // Runs once before all test cases
  test.beforeAll(async () => {
    console.log("Before All: Starting test suite");
  });

  // Runs before every test case
  test.beforeEach(async ({ page }) => {
    console.log("Before Each: Opening SauceDemo");

    await page.goto("https://www.saucedemo.com/");
  });

  // Runs after every test case
  test.afterEach(async ({ page }) => {
    console.log("After Each: Test completed");
  });

  // Runs once after all test cases
  test.afterAll(async () => {
    console.log("After All: Test suite completed");
  });

  test.skip("Valid Login", async ({ page }) => {
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();

    await expect(page).toHaveURL(/inventory/);

    console.log("Valid Login Successful");
  });

  test("Invalid Login", async ({ page }) => {
    await page.locator("#user-name").fill("wrong_user");
    await page.locator("#password").fill("wrong_password");
    await page.locator("#login-button").click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();

    console.log("Invalid Login Test Completed");
  });
});
