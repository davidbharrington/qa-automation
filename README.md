# QA Automation Practice

End-to-end test automation using **Playwright** and **TypeScript**, built by a Senior QA Analyst to sharpen automation skills on real-world sites.

## What's tested

**saucedemo.com** (demo e-commerce site)
- Login: valid user, locked-out user, wrong password
- Cart: add and remove items
- Checkout: full end-to-end purchase flow

**filmcollectorarchive.com** (my own live website)
- Home page loads with the correct title and heading
- Each main menu link goes to the right page

## How it's built
- **Page Object Model:** page objects in `pages/` (LoginPage, InventoryPage, CartPage) keep locators and actions out of the tests
- **Continuous integration:** GitHub Actions runs the full suite on every push
- **Bug tracking:** defects found while testing are logged in this repo's Issues tab

## Running the tests

    npm install
    npx playwright install
    npx playwright test --project=chromium

Run one area at a time, for example:

    npx playwright test fca --project=chromium