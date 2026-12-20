import { expect, Locator, Page, test } from "@playwright/test";
import { DashboardPage } from "./tegb_dashboard_page.ts";
import { RegisterPage } from "./tegb_register_page.ts";
import { routes } from "../fe/routes.ts";

export class LoginPage {
  private readonly page: Page;
  private readonly url = routes.login;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly registerLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-testid="username-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.loginButton = page.locator('[data-testid="submit-button"]');
    this.registerLink = page.locator('[data-testid="register-button"]');
  }

  async open(): Promise<this> {
    await this.page.goto(this.url);
    return this;
  }

  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
    return this;
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
    return this;
  }

  async clickLogin() {
    await this.loginButton.click();
    return new DashboardPage(this.page);
  }
  async clickRegister() {
    await this.registerLink.click();
    return new RegisterPage(this.page).registerFormLoaded();
  }

  async loginFormLoaded() {
    await expect(this.page).toHaveURL(this.url);
    await expect(this.loginButton).toBeVisible();
    return this;
  }

  async goToRegister() {
    return test.step("Open TEGB, head to register form", async () => {
      await this.open();
      await this.clickRegister();
      return new RegisterPage(this.page).registerFormLoaded();
    });
  }

  async loginUser(username: string, password: string) {
    return test.step("Login to TEGB", async () => {
      await this.fillUsername(username);
      await this.fillPassword(password);
      await this.clickLogin();
      return new DashboardPage(this.page).checkHomeLoaded();
    });
  }

  async loginNoCheck(username: string, password: string) {
    return test.step("Login to TEGB", async () => {
      await this.fillUsername(username);
      await this.fillPassword(password);
      await this.clickLogin();
      return new DashboardPage(this.page);
    });
  }
}
