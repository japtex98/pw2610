import { test, expect } from "../../fixtures/heroku_test.fixture";

test("check success", async ({ checkboxPage }) => {
  await checkboxPage.open();
  await checkboxPage.setCheckboxChecked(0, true);
  await expect(checkboxPage.checkboxes.nth(0)).toBeChecked();

  await checkboxPage.setCheckboxChecked(1, true);
  await expect(checkboxPage.checkboxes.nth(1)).toBeChecked();
});

test("uncheck success", async ({ checkboxPage }) => {
  await checkboxPage.open();
  await checkboxPage.setCheckboxChecked(0, false);
  await expect(checkboxPage.checkboxes.nth(0)).not.toBeChecked();

  await checkboxPage.setCheckboxChecked(1, false);
  await expect(checkboxPage.checkboxes.nth(1)).not.toBeChecked();
});
