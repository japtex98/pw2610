import { test, expect } from "../../fixtures/heroku_test.fixture";

test("Verify JavaScript alert", async ({ javaScriptAlertsPage }) => {
  await javaScriptAlertsPage.open();
  const dialog = await javaScriptAlertsPage.acceptAlert();
  expect(dialog.type).toBe("alert");
  expect(dialog.message).toBe("I am a JS Alert");
  await expect(javaScriptAlertsPage.result).toHaveText(
    "You successfully clicked an alert",
  );
});

test.describe("Verify JavaScript confirm", () => {
  test("Accept JS Confirm", async ({ javaScriptAlertsPage }) => {
    await javaScriptAlertsPage.open();
    const dialog = await javaScriptAlertsPage.acceptConfirm();
    expect(dialog.type).toBe("confirm");
    expect(dialog.message).toBe("I am a JS Confirm");
    await expect(javaScriptAlertsPage.result).toHaveText("You clicked: Ok");
  });

  test("Dismiss JS Confirm", async ({ javaScriptAlertsPage }) => {
    await javaScriptAlertsPage.open();
    const dialog = await javaScriptAlertsPage.dismissConfirm();
    expect(dialog.type).toBe("confirm");
    expect(dialog.message).toBe("I am a JS Confirm");
    await expect(javaScriptAlertsPage.result).toHaveText(
      "You clicked: Cancel",
    );
  });
});

test("Verify JavaScript prompt", async ({ javaScriptAlertsPage }) => {
  await javaScriptAlertsPage.open();
  const inputText = "Playwright Test";
  const dialog = await javaScriptAlertsPage.acceptPrompt(inputText);
  expect(dialog.type).toBe("prompt");
  expect(dialog.message).toBe("I am a JS prompt");
  await expect(javaScriptAlertsPage.result).toHaveText(
    `You entered: ${inputText}`,
  );
});
