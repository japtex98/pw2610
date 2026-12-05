import { Locator, Page } from "@playwright/test";

export class DropdownPage {
  readonly dropdown: Locator;

  constructor(private readonly page: Page) {
    this.dropdown = page.getByRole("combobox");
  }

  async open(): Promise<void> {
    await this.page.goto("https://the-internet.herokuapp.com/dropdown");
  }

  async selectDropdownOption(option: string): Promise<void> {
    await this.dropdown.selectOption(option);
  }
}