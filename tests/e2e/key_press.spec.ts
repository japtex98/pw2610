import { test, expect } from "../../fixtures/heroku_test.fixture";

test("Key Press", async ({ keyPressPage }) => {
  await keyPressPage.open();

  const keysToPress = ["A", "B", "C", "Tab"];
  for (const key of keysToPress) {
    await keyPressPage.pressKey(key);
    await expect(keyPressPage.result).toHaveText(
      `You entered: ${key.toUpperCase()}`,
    );
  }
});

