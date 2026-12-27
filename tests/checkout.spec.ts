import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
test.describe("Sauce Demo checkout", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login("standard_user", "secret_sauce");
  });

  test("user can complete a checkout", async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    // Step 2: Add an item to the cart
    await inventoryPage.addBackpackToCart();
    // Step 3: Click the cart icon
    await inventoryPage.goToCart();
    // Step 4: Click Checkout
    await cartPage.goToCheckout();
    // Step 5: Fill out personal details
        await checkoutPage.fillDetails("Test", "User", "85140");

    // Step 6: Click Continue
    await checkoutPage.clickContinue();
    // Step 7: Click Finish
    await checkoutPage.clickFinish();
    // Expected: "Thank you for your order!" is displayed
    await expect(checkoutPage.confirmationHeader).toHaveText(
      "Thank you for your order!",
    );
  });
});
