import { Dialog, Locator, Page } from "@playwright/test";

type DialogDetails = {
  type: string;
  message: string;
};

export class JavaScriptAlertsPage {
  private readonly alertButton: Locator;
  private readonly confirmButton: Locator;
  private readonly promptButton: Locator;
  readonly result: Locator;

  constructor(private readonly page: Page) {
    this.alertButton = page.getByRole("button", { name: "Click for JS Alert" });
    this.confirmButton = page.getByRole("button", {
      name: "Click for JS Confirm",
    });
    this.promptButton = page.getByRole("button", { name: "Click for JS Prompt" });
    this.result = page.getByText(
      /^(You successfully clicked an alert|You clicked: (Ok|Cancel)|You entered: .+)$/,
    );
  }

  async open(): Promise<void> {
    await this.page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  }

  async acceptAlert(): Promise<DialogDetails> {
    return this.handleDialog(this.alertButton, (dialog) => dialog.accept());
  }

  async acceptConfirm(): Promise<DialogDetails> {
    return this.handleDialog(this.confirmButton, (dialog) => dialog.accept());
  }

  async dismissConfirm(): Promise<DialogDetails> {
    return this.handleDialog(this.confirmButton, (dialog) => dialog.dismiss());
  }

  async acceptPrompt(text: string): Promise<DialogDetails> {
    return this.handleDialog(this.promptButton, (dialog) => dialog.accept(text));
  }

  private async handleDialog(
    button: Locator,
    action: (dialog: Dialog) => Promise<void>,
  ): Promise<DialogDetails> {
    const dialogPromise = this.page.waitForEvent("dialog").then(async (dialog) => {
      const details = { type: dialog.type(), message: dialog.message() };
      await action(dialog);
      return details;
    });

    await button.click();
    return dialogPromise;
  }
}
