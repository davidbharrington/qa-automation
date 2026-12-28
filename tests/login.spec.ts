import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Sauce Demo login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('valid user can log in', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText('Products')).toBeVisible();
  });

    // The data table: each line is one scenario
  const badLogins = [
    { scenario: 'locked-out user', username: 'locked_out_user', password: 'secret_sauce', error: 'locked out' },
    { scenario: 'wrong password', username: 'standard_user', password: 'bad_password', error: 'do not match' },
    { scenario: 'blank username', username: '', password: 'secret_sauce', error: 'Username is required' },
    { scenario: 'blank password', username: 'standard_user', password: '', error: 'Password is required' },

  ];

  // The loop: creates one test per line in the table
  for (const row of badLogins) {
    test(`${row.scenario} shows an error`, async () => {
      await loginPage.login(row.username, row.password);

      await expect(loginPage.errorMessage).toContainText(row.error);
    });
  }
});