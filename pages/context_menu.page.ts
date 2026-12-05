import { Locator, Page } from "@playwright/test";

export class ContextMenuPage {
  private readonly hotSpot: Locator;

  constructor(private readonly page: Page) {
    this.hotSpot = page.locator("#hot-spot");
  }

  async open(): Promise<void> {
    await this.page.goto("https://the-internet.herokuapp.com/context_menu");
  }

  async openContextMenu(): Promise<void> {
    await this.hotSpot.click({ button: "right" });
  }
}
