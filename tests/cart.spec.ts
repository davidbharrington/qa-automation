import { test, expect } from '../Fixtures/Fixtures';

test.describe('Sauce Demo cart', () => {

  test('user can add an item to the cart', async ({ inventoryPage }) => {
    await inventoryPage.addBackpackToCart();

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('user can remove an item from the cart', async ({ inventoryPage }) => {
    // Step 1: add the backpack
    await inventoryPage.addBackpackToCart();
    // Step 2: remove the backpack
    await inventoryPage.removeBackpackFromCart();
    // Expected: cart badge is hidden
    await expect(inventoryPage.cartBadge).toBeHidden();
  });
  
});