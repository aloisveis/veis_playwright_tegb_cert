import { test } from "@playwright/test";
import { LoginPage } from "../src/pages/tegb_login_page.ts";
import { visualProfile } from "../assets/profile";
import { envConfig } from "../config.ts";

test("Visual test with filled profile section", async ({ page }) => {
  const p = visualProfile;

  await new LoginPage(page)
    .open()
    .then((login) => login.loginUser(envConfig.user, envConfig.password))
    .then((dashboard) =>
      dashboard.fillProfileDetails(p.name, p.surname, p.email, p.phone, p.age),
    )
    .then((dashboard) =>
      dashboard.checkProfileDetails(p.name, p.surname, p.email, p.phone, p.age),
    )
    .then((dashboard) => dashboard.expectProfileLooksCorrect());
});
