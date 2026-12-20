import { expect, Locator, Page, test } from "@playwright/test";
import { LoginPage } from "./tegb_login_page.ts";
import { apiUrl } from "../../config";
import { endpoints } from "../api/endpoints";
import { routes } from "../fe/routes.ts";

export class RegisterPage {
  private readonly page: Page;
  private readonly url = routes.register;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly emailInput: Locator;
  private readonly registerButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-testid="username-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.registerButton = page.locator('[data-testid="submit-button"]');
    this.emailInput = page.locator('[data-testid="email-input"]');
  }

  async registerFormLoaded() {
    await expect(this.page).toHaveURL(this.url);
    await expect(this.registerButton).toBeVisible();
    return this;
  }

  async clickRegister() {
    await this.registerButton.click();
    return new LoginPage(this.page);
  }

  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
    return this;
  }

  async fillEmail(username: string) {
    await this.emailInput.fill(username);
    return this;
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
    return this;
  }
  async registerUser(username: string, password: string, email: string) {
    return test.step("Register to TEGB", async () => {
      await this.fillUsername(username);
      await this.fillPassword(password);
      await this.fillEmail(email);
      const registerResponsePromise = this.page.waitForResponse(
        apiUrl(endpoints.register),
      );
      await this.clickRegister();
      const registerResponse = await registerResponsePromise;
      expect(registerResponse.status(), "Register Response is 201").toBe(201);
      return new LoginPage(this.page).loginFormLoaded();
    });
  }
}
