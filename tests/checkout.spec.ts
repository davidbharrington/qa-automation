import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
test.describe("Sauce Demo checkout", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login("standard_user", "secret_sauce");
  });

  test("user can complete a checkout", async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    // Step 2: Add an item to the cart
    await inventoryPage.addBackpackToCart();
    // Step 3: Click the cart icon
    await inventoryPage.goToCart();
    // Step 4: Click Checkout
    await cartPage.goToCheckout();
    // Step 5: Fill out personal details
    await page.locator('[data-test="firstName"]').fill("text");
    await page.locator('[data-test="lastName"]').fill("text");
    await page.locator('[data-test="postalCode"]').fill("text");

    // Step 6: Click Continue
    await page.locator('[data-test="continue"]').click();
    // Step 7: Click Finish
    await page.locator('[data-test="finish"]').click();
    // Expected: "Thank you for your order!" is displayed
    await expect(page.locator('[data-test="complete-header"]')).toHaveText(
      "Thank you for your order!",
    );
  });
});
