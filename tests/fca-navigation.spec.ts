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
   // The data table: each line is one menu link
  const menuLinks = [
    { link: 'About', url: /#\/about/ },
    { link: 'Film Reviews', url: /#\/film/ },
    { link: 'Book Reviews', url: /#\/books/ },
    { link: 'Physical Media Reviews', url: /#\/physical-media/ },
  ];

  // The loop: creates one test per line in the table
  for (const row of menuLinks) {
    test(`${row.link} link goes to the ${row.link} page`, async ({ page }) => {
      await homePage.goToMenuLink(row.link);

      await expect(page).toHaveURL(row.url);
    });
  }
});