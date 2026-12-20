import { expect, Locator, Page, test } from "@playwright/test";
import { routes } from "../fe/routes.ts";

export class TransactionsPage {
  private readonly page: Page;
  private readonly url = routes.transactions;
  private readonly transactionsPage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.transactionsPage = page.locator('[data-testid="transactions-page"]');
  }
  async checkTransactionsLoaded() {
    return test.step("Check transactions page is visible", async () => {
      await expect(this.page).toHaveURL(this.url);
      await expect(this.transactionsPage).toBeVisible();
      return this;
    });
  }
}
