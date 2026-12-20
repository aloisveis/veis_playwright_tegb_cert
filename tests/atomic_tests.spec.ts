import { test } from "@playwright/test";
import { LoginPage } from "../src/pages/tegb_login_page.ts";
import { DashboardPage } from "../src/pages/tegb_dashboard_page.ts";
import { envConfig } from "../config.ts";

test.describe("Atomic tests: Dashboard", () => {
  let dashboard: DashboardPage;
  const MENU_DEFECT =
    "BUG-2: Accounts and Transactions menu items are disabled";

  test.beforeEach(async ({ page }) => {
    const loginPage = await new LoginPage(page).open();
    const username = envConfig.user;
    const password = envConfig.password;
    dashboard = await loginPage.loginNoCheck(username, password);
  });

  test("Menu shows all items", async () => {
    await dashboard.checkMenuItems();
  });

  test("Home page shows accounts items visibility", async () => {
    await dashboard.checkAccountVisibility();
  });

  test("Home page shows profile items visibility", async () => {
    await dashboard.checkProfileVisibility();
  });

  test("Header items visibility", async () => {
    await dashboard.checkHeaderVisibility();
  });

  test("Check home page text content", async () => {
    await dashboard.checkElementsText();
  });

  test("Click menu home, check the page loads", async () => {
    await dashboard.clickHomeMenu();
  });

  test("Click menu support, check the page loads", async () => {
    await dashboard.clickSupportMenu();
  });

  test("Click menu accounts, check the page loads", async () => {
    test.fail(true, MENU_DEFECT);
    await dashboard.clickAccountsMenu();
  });

  test("Click menu transactions, check the page loads", async () => {
    test.fail(true, MENU_DEFECT);
    await dashboard.clickTransactionsMenu();
  });

  test("Click logout button, check login page loads", async () => {
    await dashboard.logoutUser();
  });
});
