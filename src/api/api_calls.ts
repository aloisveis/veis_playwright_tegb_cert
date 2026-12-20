import { apiUrl } from "../../config";
import { endpoints } from "../api/endpoints";
import { APIRequestContext, expect, test } from "@playwright/test";

export class ApiCalls {
  private token?: string;

  constructor(private readonly request: APIRequestContext) {}

  async apiLogin(username: string, password: string): Promise<this> {
    return test.step("Login via API", async () => {
      const response = await this.request.post(apiUrl(endpoints.login), {
        data: { username, password },
      });
      expect(response.status(), "Login response is 201").toBe(201);

      const body = await response.json();
      expect(typeof body.access_token, "access_token is a string").toBe(
        "string",
      );
      expect(
        body.access_token.length,
        "access_token is not empty",
      ).toBeGreaterThan(0);

      this.token = body.access_token;
      return this;
    });
  }

  async createAccount(startBalance: number, type: string) {
    return test.step("Create account via API", async () => {
      const response = await this.request.post(
        apiUrl(endpoints.createAccount),
        {
          headers: { Authorization: `Bearer ${this.token}` },
          data: { startBalance, type },
        },
      );
      expect(response.status(), "Create account response is 201").toBe(201);
      return response.json();
    });
  }
}
