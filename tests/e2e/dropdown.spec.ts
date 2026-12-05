import { test, expect } from "../../fixtures/heroku_test.fixture";

test("select option", async ({ dropdownPage }) => {
  await dropdownPage.open();
  await dropdownPage.selectDropdownOption("Option 1");
  await expect(dropdownPage.dropdown).toHaveValue("1");

  await dropdownPage.selectDropdownOption("Option 2");
  await expect(dropdownPage.dropdown).toHaveValue("2");
});
