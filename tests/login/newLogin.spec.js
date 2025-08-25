import { test } from "@playwright/test";
import { LoginPage } from "../../pageObjects/login.po.js";

const testData = require("../../fixtures/loginFixture.json");

test.beforeEach(async ({ page }) => {
  await page.goto("https://github.com/login");
});

test.describe("Valid Login test", () => {
  test("Login using valid username and password", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(
      testData.validUser.username,
      testData.validUser.password
    );
    await loginPage.verifyValidLogin();
  });
});
test.describe("Invalid Login test", () => {
  test("Login using invalid username and password", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(
      testData.invalidUser.username,
      testData.invalidUser.password
    );
    await loginPage.verifyInvalidLogin();
  });
  test("Login using valid username and invalid password", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(
      testData.invalidUser.username,
      testData.invalidUser.password
    );
    await loginPage.verifyInvalidLogin();
  });
  test("Login using invalid username and invalid password", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(
      testData.invalidUser.username,
      testData.invalidUser.password
    );
    await loginPage.verifyInvalidLogin();
  });
});
