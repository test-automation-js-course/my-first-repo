const { test, expect } = require("@playwright/test");

test.describe("Authentication on Sauce Demo @ui", () => {
  test("User should be able to log in successfully", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user");
    await page.locator('[placeholder="Password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  });

  test("Locked out user should see error message", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("locked_out_user");
    await page.locator('[placeholder="Password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator("body")).toContainText(
      "Epic sadface: Sorry, this user has been locked out.",
    );
  });
});
