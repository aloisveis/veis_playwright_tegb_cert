import { expect, Locator, Page, test } from "@playwright/test";
import { routes } from "../fe/routes.ts";

export class SupportPage {
  private readonly page: Page;
  private readonly url = routes.support;
  private readonly supportPage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.supportPage = page.locator('[data-testid="support-page"]');
  }
  async checkSupportLoaded() {
    return test.step("Check support page is visible", async () => {
      await expect(this.page).toHaveURL(this.url);
      await expect(this.supportPage).toBeVisible();
      return this;
    });
  }
}
