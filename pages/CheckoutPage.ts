import { Page, Locator } from "@playwright/test";

export class CheckoutPage {
  // Part 1: the list
  readonly page: Page;
  readonly firstNameInput: Locator;
  // add: lastNameInput
  readonly lastNameInput: Locator;
  // add: postalCodeInput
  readonly postalCodeInput: Locator;
  // add: continueButton
  readonly continueButton: Locator;
  // add: finishButton
  readonly finishButton: Locator;
  // add: confirmationHeader
  readonly confirmationHeader: Locator;

  // Part 2: how to find each one
  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.confirmationHeader = page.locator('[data-test="complete-header"]');
    // add the other five here
  }

    // Part 3: the actions
  async fillDetails(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  // add: clickContinue
    async clickContinue() {
    await this.continueButton.click();
  }
  // add: clickFinish
    async clickFinish() {
    await this.finishButton.click();
  }    
}