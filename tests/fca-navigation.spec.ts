import { test, expect } from '@playwright/test';

test.describe('Film Collector Archive - navigation', () => {
  test.beforeEach(async ({ page }) => {
    // Step 1: Open the home page
    await page.goto('https://www.filmcollectorarchive.com/');
  });

  test('home page shows the Welcome heading', async ({ page }) => {
    // Step 2: Check the browser tab title
    await expect(page).toHaveTitle('Film Collector Archive');
    // Step 3: Check the Welcome heading appears
    await expect(page.getByRole('heading', { name: 'Welcome', level: 1 })).toBeVisible();
  });

  test('About link goes to the About page', async ({ page }) => {
    // Step 2: Click About in the menu
    await page.getByRole('link', { name: 'About' }).click();
    // Step 3: Check the address changed to the About page
    await expect(page).toHaveURL(/#\/about/);
  });

  test('Film Reviews link goes to the Film Reviews page', async ({ page }) => {
    // Step 2: Click Film Reviews in the menu
    await page.getByRole('link', { name: 'Film Reviews' }).click();
    // Step 3: Check the address changed to the Film Reviews page
    await expect(page).toHaveURL(/#\/film/);
  });

  test('Book Reviews link goes to the Book Reviews page', async ({ page }) => {
    // Step 2: Click Book Reviews in the menu
    await page.getByRole('link', { name: 'Book Reviews' }).click();
    // Step 3: Check the address changed to the Book Reviews page
    await expect(page).toHaveURL(/#\/books/);
  });

  test('Physical Media Reviews link goes to the Physical Media Reviews page', async ({ page }) => {
    // Step 2: Click Physical Media Reviews in the menu
    await page.getByRole('link', { name: 'Physical Media Reviews' }).click();
    // Step 3: Check the address changed to the Physical Media Reviews page
    await expect(page).toHaveURL(/#\/physical-media/);
  });
});