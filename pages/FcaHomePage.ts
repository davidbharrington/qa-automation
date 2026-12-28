import { Page, Locator } from "@playwright/test";

export class FcaHomePage {
  // Part 1: the list
  readonly page: Page;
  readonly welcomeHeading: Locator;
  readonly aboutLink: Locator;
  readonly filmReviewsLink: Locator;
  readonly bookReviewsLink: Locator;
  readonly physicalMediaReviewsLink: Locator;

  // Part 2: how to find each one
  constructor(page: Page) {
    this.page = page;
    this.welcomeHeading = page.getByRole("heading", { name: "Welcome", level: 1 });
    this.aboutLink = page.getByRole("link", { name: "About" });
    this.filmReviewsLink = page.getByRole("link", { name: "Film Reviews" });
    this.bookReviewsLink = page.getByRole("link", { name: "Book Reviews" });
    this.physicalMediaReviewsLink = page.getByRole("link", { name: "Physical Media Reviews" });

  }

    // Part 3: the actions
  async goto() {
    await this.page.goto("https://www.filmcollectorarchive.com/");
  }

  async goToAbout() {
    await this.aboutLink.click();
  }
  async goToFilmReviews() {
    await this.filmReviewsLink.click();
  }
  async goToBookReviews() {
    await this.bookReviewsLink.click();
  }
  async goToPhysicalMediaReviews() {
    await this.physicalMediaReviewsLink.click();
  }
    async goToMenuLink(name: string) {
    await this.page.getByRole("link", { name }).click();
  }
}