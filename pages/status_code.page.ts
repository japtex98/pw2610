import { Locator, Page } from "@playwright/test";

export class StatusCodePage {
  private readonly statusCodeLinks: Locator;

  constructor(private readonly page: Page) {
    this.statusCodeLinks = page.getByRole("link");
  }

  async open(): Promise<void> {
    await this.page.goto("https://the-internet.herokuapp.com/status_codes");
  }

  async clickStatusCode(code: string): Promise<void> {
    await this.statusCodeLinks.filter({ hasText: code }).click();
  }
}
