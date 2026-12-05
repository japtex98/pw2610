import { Locator, Page } from "@playwright/test";

export class CheckboxPage {
  readonly checkboxes: Locator;

  constructor(private readonly page: Page) {
    this.checkboxes = page.getByRole("checkbox");
  }

  async open(): Promise<void> {
    await this.page.goto("https://the-internet.herokuapp.com/checkboxes");
  }

  async setCheckboxChecked(index: number, checked: boolean): Promise<void> {
    await this.checkboxes.nth(index).setChecked(checked);
  }
}
