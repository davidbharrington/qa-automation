import { test, expect } from "@playwright/test";

test.describe("Sauce Demo checkout", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();
  });

  test("user can complete a checkout", async ({ page }) => {
    // Step 2: Add an item to the cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    // Step 3: Click the cart icon
    await page.locator('[data-test="shopping-cart-link"]').click();
    // Step 4: Click Checkout
    await page.locator('[data-test="checkout"]').click();

    // Step 5: Fill out personal details
    await page.locator('[data-test="firstName"]').fill("text");
    await page.locator('[data-test="lastName"]').fill("text");
    await page.locator('[data-test="postalCode"]').fill("text");

    // Step 6: Click Continue
    await page.locator('[data-test="continue"]').click();
    // Step 7: Click Finish
    await page.locator('[data-test="finish"]').click();
    // Expected: "Thank you for your order!" is displayed
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
  });
});
