import { test, expect } from "../../fixtures/heroku_test.fixture";

test("Verify status codes", async ({ page, statusCodePage }) => {
  const statusCodes = ["200", "301", "404", "500"];
  for (const code of statusCodes) {
    await statusCodePage.open();
    await statusCodePage.clickStatusCode(code);
    await expect(page).toHaveURL(
      `https://the-internet.herokuapp.com/status_codes/${code}`,
    );
  }
});
