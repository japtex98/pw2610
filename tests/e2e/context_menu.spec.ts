import { test, expect } from "../../fixtures/heroku_test.fixture";

test("Verify context menu functionality", async ({ page, contextMenuPage }) => {
  await contextMenuPage.open();

  const dialogPromise = page.waitForEvent("dialog").then(async (dialog) => {
    const details = { type: dialog.type(), message: dialog.message() };
    await dialog.accept();
    return details;
  });
  await contextMenuPage.openContextMenu();

  const dialog = await dialogPromise;
  expect(dialog.type).toBe("alert");
  expect(dialog.message).toBe("You selected a context menu");
});
