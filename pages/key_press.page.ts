import { Locator, Page } from "@playwright/test";

export class KeyPressPage {
  private readonly input: Locator;
  readonly result: Locator;

  constructor(private readonly page: Page) {
    this.input = page.getByRole("textbox");
    this.result = page.getByText(/^You entered:/);
  }

  async open(): Promise<void> {
    await this.page.goto("https://the-internet.herokuapp.com/key_presses");
  }

  async pressKey(key: string): Promise<void> {
    await this.input.click();
    await this.input.press(key);
  }
}
