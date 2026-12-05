import { test, expect } from "../../fixtures/heroku_test.fixture";

test("Drag and drop", async ({ dragAndDropPage }) => {
  await dragAndDropPage.open();
  await expect(dragAndDropPage.columnAText).toHaveText("A");

  await dragAndDropPage.dragColumnAToB();
  await expect(dragAndDropPage.columnAText).toHaveText("B");
  await expect(dragAndDropPage.columnBText).toHaveText("A");
});