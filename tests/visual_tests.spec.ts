import { test } from "@playwright/test";
import { LoginPage } from "../src/pages/tegb_login_page.ts";
import { envConfig } from "../config.ts";

test("Visual test with filled profile section", async ({ page }) => {
  await new LoginPage(page)
    .open()
    .then((login) => login.loginUser(envConfig.user, envConfig.password))
    .then((dashboard) => dashboard.expectProfileLooksCorrect());
});
