import { test } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { readFileSync } from "fs";
import { LoginPage } from "../src/pages/tegb_login_page.ts";
import { ApiCalls } from "../src/api/api_calls.ts";
import { ACCOUNT_TYPE } from "../assets/accounts.ts";

type BalanceCase = { label: string; balance: number; knownDefect?: string };

const cases: BalanceCase[] = JSON.parse(
  readFileSync("assets/balances.json", "utf-8"),
);

test.describe("Data-driven test: Account balance combinations, new user for each balance in JSON", () => {
  for (const { label, balance, knownDefect } of cases) {
    test(`Account shows balance ${balance} (${label})`, async ({
      page,
      request,
    }) => {
      test.fail(!!knownDefect, knownDefect);
      const email = faker.internet.email();
      const password = faker.internet.password({ length: 12 });
      const username = faker.internet.username();
      const accountType = ACCOUNT_TYPE;

      const api = new ApiCalls(request);
      let accountNumber = "";

      await new LoginPage(page)
        .open()
        .then((login) => login.goToRegister())
        .then((register) => register.registerUser(username, password, email))
        .then((login) =>
          test.step("Create account via API", async () => {
            await api.apiLogin(username, password);
            const account = await api.createAccount(balance, accountType);
            accountNumber = account.accountNumber;
            return login;
          }),
        )
        .then((login) => login.loginUser(username, password))
        .then((dashboard) =>
          dashboard.checkAccountDetails(accountNumber, accountType, balance),
        );
    });
  }
});
