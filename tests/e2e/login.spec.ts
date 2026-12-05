import { test, expect } from "../../fixtures/heroku_test.fixture";

test("login success with valid credentials", async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.login("tomsmith", "SuperSecretPassword!");
  await expect(loginPage.successHeading).toBeVisible();
});

[
  {
    username: "aaaaaaaa",
    password: "bbbbbbbb",
    expectedMsg: "Your username is invalid!",
  },
  {
    username: "tomsmith",
    password: "bbbbbbbb",
    expectedMsg: "Your password is invalid!",
  },
].forEach(({ username, password, expectedMsg }) => {
  test(`login fail with wrong username: ${username} and password: ${password}`, async ({
    loginPage,
  }) => {
    await loginPage.open();
    await loginPage.login(username, password);
    await expect(loginPage.errorMessage).toContainText(expectedMsg);
  });
});
