import { expect, Locator, Page, test } from "@playwright/test";
import { routes } from "../fe/routes.ts";
import { LoginPage } from "./tegb_login_page.ts";
import { SupportPage } from "./tegb_support_page.ts";
import { AccountsPage } from "./tegb_accounts_page.ts";
import { TransactionsPage } from "./tegb_transactions_page.ts";

export class DashboardPage {
  private readonly page: Page;
  private readonly url = routes.dashboard;
  private readonly accountSummary: Locator;
  private readonly editButton: Locator;
  private readonly nameInput: Locator;
  private readonly surnameInput: Locator;
  private readonly emailInput: Locator;
  private readonly phoneInput: Locator;
  private readonly saveButton: Locator;
  private readonly logoutButton: Locator;
  private readonly accountsButton: Locator;
  private readonly ageInput: Locator;
  private readonly accountNumber: Locator;
  private readonly accountType: Locator;
  private readonly accountBalance: Locator;
  private readonly menuHome: Locator;
  private readonly menuAccounts: Locator;
  private readonly menuTransactions: Locator;
  private readonly menuSupport: Locator;
  private readonly nameValue: Locator;
  private readonly surnameValue: Locator;
  private readonly emailValue: Locator;
  private readonly phoneValue: Locator;
  private readonly ageValue: Locator;
  private readonly profileHeader: Locator;
  private readonly accountHeader: Locator;
  private readonly accountNumberHeader: Locator;
  private readonly accountTypeHeader: Locator;
  private readonly accountBalanceHeader: Locator;
  private readonly accountsSection: Locator;
  private readonly tegbHeader: Locator;
  private readonly tegbLogo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.editButton = page.locator(
      '[data-testid="toggle-edit-profile-button"]',
    );
    this.nameInput = page.locator('[data-testid="change-name-input"]');
    this.surnameInput = page.locator('[data-testid="change-surname-input"]');
    this.emailInput = page.locator('[data-testid="change-email-input"]');
    this.phoneInput = page.locator('[data-testid="change-phone-input"]');
    this.ageInput = page.locator('[data-testid="change-age-input"]');
    this.saveButton = page.locator('[data-testid="save-changes-button"]');
    this.accountsButton = page.locator('[data-testid="add-account-button"]');
    this.accountSummary = page.locator('[data-testid="account-summary"]');
    this.accountNumber = page.locator('[data-testid="account-number"]');
    this.accountType = page.locator('[data-testid="account-type"]');
    this.accountBalance = page.locator('[data-testid="account-balance"]');
    this.logoutButton = page.locator('[data-testid="logout-button"]');
    this.menuHome = page.locator('[data-testid="menu-home"]');
    this.menuAccounts = page.locator('[data-testid="menu-accounts"]');
    this.menuTransactions = page.locator('[data-testid="menu-transactions"]');
    this.menuSupport = page.locator('[data-testid="menu-support"]');
    this.nameValue = page.locator('[data-testid="name"]');
    this.surnameValue = page.locator('[data-testid="surname"]');
    this.emailValue = page.locator('[data-testid="email"]');
    this.phoneValue = page.locator('[data-testid="phone"]');
    this.ageValue = page.locator('[data-testid="age"]');
    this.profileHeader = page.locator('[data-testid="profile-details-title"]');
    this.accountHeader = page.locator('[data-testid="accounts-title"]');
    this.accountsSection = page.locator('[data-testid="accounts-section"]');
    this.accountNumberHeader = page.locator(
      '[data-testid="account-number-heading"]',
    );
    this.accountTypeHeader = page.locator(
      '[data-testid="account-type-heading"]',
    );
    this.accountBalanceHeader = page.locator(
      '[data-testid="account-balance-heading"]',
    );
    this.tegbHeader = page.locator('[data-testid="app-title"]');
    this.tegbLogo = page.locator('[data-testid="logo-img"]');
  }

  async checkHomeLoaded() {
    await expect(this.page).toHaveURL(this.url);
    await expect(this.accountSummary).toBeVisible();
    await expect(this.accountsSection).toBeVisible();
    return this;
  }

  async fillProfileDetails(
    name: string,
    surname: string,
    email: string,
    phone: string,
    age: number,
  ) {
    return test.step("Fill details", async () => {
      await this.clickEditButton();
      await this.nameInput.fill(name);
      await this.surnameInput.fill(surname);
      await this.emailInput.fill(email);
      await this.phoneInput.fill(phone);
      await this.ageInput.fill(age.toString());
      await this.clickSaveButton();
      return this;
    });
  }
  async clickEditButton() {
    await this.editButton.click();
    return this;
  }
  async clickLogoutButton() {
    await this.logoutButton.click();
    return this;
  }
  async clickSaveButton() {
    await this.saveButton.click();
    return this;
  }
  async checkAccountDetails(
    accountNumber: string,
    accountType: string,
    accountBalance: number,
  ) {
    return test.step("Check account is filled and visible", async () => {
      await expect(this.accountNumber).toBeVisible();
      await expect(this.accountNumber).toHaveText(accountNumber);

      await expect(this.accountType).toBeVisible();
      await expect(this.accountType).toHaveText(accountType);

      await expect(this.accountBalance).toBeVisible();
      await expect(this.accountBalance).toHaveText(
        new RegExp(`^${accountBalance.toFixed(2)}\\s+\\S+$`),
      );
      return this;
    });
  }
  async checkProfileDetails(
    name: string,
    surname: string,
    email: string,
    phone: string,
    age: number,
  ) {
    return test.step("Check details are filled and visible", async () => {
      await expect(this.nameInput).toBeVisible();
      await expect(this.surnameInput).toBeVisible();
      await expect(this.emailInput).toBeVisible();
      await expect(this.phoneInput).toBeVisible();
      await expect(this.ageInput).toBeVisible();

      await expect(this.nameInput).toHaveValue(name);
      await expect(this.surnameInput).toHaveValue(surname);
      await expect(this.emailInput).toHaveValue(email);
      await expect(this.phoneInput).toHaveValue(phone);
      await expect(this.ageInput).toHaveValue(age.toString());
      return this;
    });
  }
  async logoutUser() {
    return test.step("Logout user", async () => {
      await this.clickLogoutButton();
      return new LoginPage(this.page).loginFormLoaded();
    });
  }

  async checkMenuItems() {
    return test.step("Check menu items are visible", async () => {
      const menuItems = [
        this.menuHome,
        this.menuAccounts,
        this.menuTransactions,
        this.menuSupport,
      ];
      for (const item of menuItems) {
        await expect(item).toBeVisible();
      }
      return this;
    });
  }
  async checkProfileVisibility() {
    return test.step("Check profile content is visible", async () => {
      const profileItems = [
        this.nameValue,
        this.surnameValue,
        this.emailValue,
        this.phoneValue,
        this.ageValue,
        this.editButton,
        this.accountSummary,
      ];
      for (const item of profileItems) {
        await expect(item).toBeVisible();
      }
      return this;
    });
  }
  async checkAccountVisibility() {
    return test.step("Check account content is visible", async () => {
      const accountItems = [
        this.accountNumber,
        this.accountType,
        this.accountBalance,
      ];
      for (const item of accountItems) {
        await expect(item).toBeVisible();
      }
      return this;
    });
  }

  async checkHeaderVisibility() {
    return test.step("Check header content is visible", async () => {
      const headerFooterItems = [this.tegbHeader, this.tegbLogo];
      for (const item of headerFooterItems) {
        await expect(item).toBeVisible();
      }
      return this;
    });
  }

  async clickHomeMenu() {
    await expect(this.menuHome, "Home menu is enabled").toBeEnabled({
      timeout: 2000,
    });
    await this.menuHome.click();
    return new DashboardPage(this.page).checkHomeLoaded();
  }
  async clickAccountsMenu() {
    await expect(this.menuAccounts, "Accounts menu is enabled").toBeEnabled({
      timeout: 2000,
    });
    await this.menuAccounts.click();
    return new AccountsPage(this.page).checkAccountsLoaded();
  }
  async clickTransactionsMenu() {
    await expect(
      this.menuTransactions,
      "Transactions menu is enabled",
    ).toBeEnabled({ timeout: 2000 });
    await this.menuTransactions.click();
    return new TransactionsPage(this.page).checkTransactionsLoaded();
  }
  async clickSupportMenu() {
    await expect(this.menuSupport, "Support menu is enabled").toBeEnabled({
      timeout: 2000,
    });
    await this.menuSupport.click();
    return new SupportPage(this.page).checkSupportLoaded();
  }

  async checkElementsText() {
    return test.step("Check account content is visible", async () => {
      await expect.soft(this.profileHeader).toHaveText("Detaily Profilu");
      await expect.soft(this.accountHeader).toHaveText("Účty");
      await expect.soft(this.editButton).toHaveText("Upravit profil");
      await expect.soft(this.accountsButton).toHaveText("Přidat účet");
      await expect.soft(this.logoutButton).toHaveText("Odhlásit se");
      await expect.soft(this.nameValue.locator("strong")).toHaveText("Jméno:");
      await expect
        .soft(this.surnameValue.locator("strong"))
        .toHaveText("Příjmení:");
      await expect.soft(this.emailValue.locator("strong")).toHaveText("Email:");
      await expect
        .soft(this.phoneValue.locator("strong"))
        .toHaveText("Telefon:");
      await expect.soft(this.ageValue.locator("strong")).toHaveText("Věk:");
      await expect.soft(this.accountNumberHeader).toHaveText("Číslo účtu");
      await expect.soft(this.accountTypeHeader).toHaveText("Typ účtu");
      await expect.soft(this.accountBalanceHeader).toHaveText("Zůstatek");
      return this;
    });
  }

  async expectProfileLooksCorrect() {
    return test.step("Profile section matches the visual baseline", async () => {
      await expect(this.accountSummary).toBeVisible();
      await expect(this.accountSummary).toHaveScreenshot("profile-section.png");
      return this;
    });
  }
}
