import { test, expect } from "../../fixtures/heroku_test.fixture";

test("Horizontal Slider", async ({ horizontalSliderPage }) => {
  await horizontalSliderPage.open();
  await horizontalSliderPage.moveTo(4);
  await expect(horizontalSliderPage.value).toHaveText("4");
});