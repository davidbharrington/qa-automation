import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Sauce Demo cart', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    inventoryPage = new InventoryPage(page);
  });

  test('user can add an item to the cart', async () => {
    await inventoryPage.addBackpackToCart();

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('user can remove an item from the cart', async () => {
    // Step 1: add the backpack
    await inventoryPage.addBackpackToCart();
    // Step 2: remove the backpack
    await inventoryPage.removeBackpackFromCart();
    // Expected: cart badge is hidden
    await expect(inventoryPage.cartBadge).toBeHidden();
  });
  
});