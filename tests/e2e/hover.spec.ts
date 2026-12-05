import { test, expect } from "../../fixtures/heroku_test.fixture";

test("Verify hover functionality", async ({ hoverPage }) => {
  await hoverPage.open();
  await hoverPage.hoverFirstUser();

  await expect(hoverPage.firstUserName).toBeVisible();
  await expect(hoverPage.firstUserName).toHaveText("name: user1");
  await expect(hoverPage.firstUserProfileLink).toHaveAttribute(
    "href",
    "/users/1",
  );
});