import { expect, Locator, Page, test } from "@playwright/test";
import { routes } from "../fe/routes.ts";

export class AccountsPage {
  private readonly page: Page;
  private readonly url = routes.accounts;
  private readonly accountsPage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.accountsPage = page.locator('[data-testid="accounts-page"]');
  }
  async checkAccountsLoaded() {
    return test.step("Check accounts page is visible", async () => {
      await expect(this.page).toHaveURL(this.url);
      await expect(this.accountsPage).toBeVisible();
      return this;
    });
  }
}
