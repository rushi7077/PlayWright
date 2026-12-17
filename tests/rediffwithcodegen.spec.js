import { test, expect } from "@playwright/test";

test("Rediff demo", async ({ page }) => {
  await page.goto("https://www.rediff.com/");
  await page.getByRole("link", { name: "Sign in" }).click();

  await page.getByRole("textbox", { name: "Username" }).fill("Rushikesh");

  await page.locator("#password").fill("Rushi@123");
  await page.getByRole("button", { name: "Log In" }).click();



});
