import { test, expect } from "@playwright/test";
import { envConfig, apiUrl } from "../config.ts";
import { endpoints } from "../src/api/endpoints.ts";

test("API test: Login API returns 201 and an access token", async ({
  request,
}) => {
  const response = await request.post(apiUrl(endpoints.login), {
    data: { username: envConfig.user, password: envConfig.password },
  });

  expect(response.status(), "Status code is 201").toBe(201);

  const body = await response.json();
  expect(body, "Response body has access_token").toHaveProperty("access_token");
  expect(typeof body.access_token, "access_token is a string").toBe("string");
  expect(body.access_token.length, "access_token is not empty").toBeGreaterThan(
    0,
  );
});
