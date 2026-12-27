import { test, expect } from '@playwright/test';
import { FcaHomePage } from '../pages/FcaHomePage';
test.describe('Film Collector Archive - navigation', () => {
    let homePage: FcaHomePage;

  test.beforeEach(async ({ page }) => {
    // Step 1: Open the home page
    homePage = new FcaHomePage(page);
    await homePage.goto();
  });

  test('home page shows the Welcome heading', async ({ page }) => {
    // Step 2: Check the browser tab title
    await expect(page).toHaveTitle('Film Collector Archive');
    // Step 3: Check the Welcome heading appears
    await expect(homePage.welcomeHeading).toBeVisible();
  });

  test('About link goes to the About page', async ({ page }) => {
    // Step 2: Click About in the menu
    await homePage.goToAbout();
    // Step 3: Check the address changed to the About page
    await expect(page).toHaveURL(/#\/about/);
  });

  test('Film Reviews link goes to the Film Reviews page', async ({ page }) => {
    // Step 2: Click Film Reviews in the menu
    await homePage.goToFilmReviews();
    // Step 3: Check the address changed to the Film Reviews page
    await expect(page).toHaveURL(/#\/film/);
  });

  test('Book Reviews link goes to the Book Reviews page', async ({ page }) => {
    // Step 2: Click Book Reviews in the menu
    await homePage.goToBookReviews();
    // Step 3: Check the address changed to the Book Reviews page
    await expect(page).toHaveURL(/#\/books/);
  });

  test('Physical Media Reviews link goes to the Physical Media Reviews page', async ({ page }) => {
    // Step 2: Click Physical Media Reviews in the menu
    await homePage.goToPhysicalMediaReviews();
    // Step 3: Check the address changed to the Physical Media Reviews page
    await expect(page).toHaveURL(/#\/physical-media/);
  });
});