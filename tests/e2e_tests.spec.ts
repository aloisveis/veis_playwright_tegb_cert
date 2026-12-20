import { test } from "@playwright/test";
import { LoginPage } from "../src/pages/tegb_login_page.ts";
import { faker } from "@faker-js/faker";
import { ApiCalls } from "../src/api/api_calls.ts";
import { ACCOUNT_TYPE } from "../assets/accounts.ts";

test("E2E test: Register, login and logout, with bank account and profile fill", async ({
  page,
  request,
}) => {
  const email = faker.internet.email();
  const password = faker.internet.password({ length: 12 });
  const name = faker.person.firstName();
  const surname = faker.person.lastName();
  const username = faker.internet.username({
    firstName: name,
    lastName: surname,
  });
  const phone = faker.string.numeric(9);
  const age = faker.number.int({ min: 15, max: 99 });
  const startBalance = faker.number.int({ min: 1, max: 9999999 });
  const accountType = ACCOUNT_TYPE;
  const loginPage = new LoginPage(page);
  const api = new ApiCalls(request);
  let accountNumber = "";

  await loginPage
    .goToRegister()
    .then((register) => register.registerUser(username, password, email))
    .then(async (login) => {
      await api.apiLogin(username, password);
      const account = await api.createAccount(startBalance, accountType);
      accountNumber = account.accountNumber;
      return login;
    })
    .then((login) => login.loginUser(username, password))
    .then((dashboard) =>
      dashboard.checkAccountDetails(accountNumber, accountType, startBalance),
    )
    .then((dashboard) =>
      dashboard.fillProfileDetails(name, surname, email, phone, age),
    )
    .then((dashboard) =>
      dashboard.checkProfileDetails(name, surname, email, phone, age),
    )
    .then((dashboard) => dashboard.logoutUser());
});
