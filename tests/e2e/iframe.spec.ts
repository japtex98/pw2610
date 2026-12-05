import { test, expect } from "../../fixtures/heroku_test.fixture";

test("Verify iframe content", async ({ iframePage }) => {
  await iframePage.open();

  await test.step("Verify content in left frame", async () => {
    await expect(iframePage.leftContent).toHaveText("LEFT");
  });

  await test.step("Verify content in middle frame", async () => {
    await expect(iframePage.middleContent).toHaveText("MIDDLE");
  });

  await test.step("Verify content in right frame", async () => {
    await expect(iframePage.rightContent).toHaveText("RIGHT");
  });

  await test.step("Verify content in bottom frame", async () => {
    await expect(iframePage.bottomContent).toHaveText("BOTTOM");
  });
});

test("Verify TinyMCE editor content", async ({ tinyMcePage }) => {
  await tinyMcePage.open();
  await expect(tinyMcePage.content).toHaveText("Your content goes here.");
});
