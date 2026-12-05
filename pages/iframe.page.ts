import { Locator, Page } from "@playwright/test";

export class IframePage {
  readonly leftContent: Locator;
  readonly middleContent: Locator;
  readonly rightContent: Locator;
  readonly bottomContent: Locator;

  constructor(private readonly page: Page) {
    const topFrame = page.frameLocator('frame[name="frame-top"]');
    this.leftContent = topFrame
      .frameLocator('frame[name="frame-left"]')
      .getByText("LEFT", { exact: true });
    this.middleContent = topFrame
      .frameLocator('frame[name="frame-middle"]')
      .getByText("MIDDLE", { exact: true });
    this.rightContent = topFrame
      .frameLocator('frame[name="frame-right"]')
      .getByText("RIGHT", { exact: true });
    this.bottomContent = page
      .frameLocator('frame[name="frame-bottom"]')
      .getByText("BOTTOM", { exact: true });
  }

  async open(): Promise<void> {
    await this.page.goto("https://the-internet.herokuapp.com/nested_frames");
  }
}

export class TinyMcePage {
  readonly content: Locator;

  constructor(private readonly page: Page) {
    this.content = page
      .frameLocator("#mce_0_ifr")
      .getByText("Your content goes here.", { exact: true });
  }

  async open(): Promise<void> {
    await this.page.goto("https://the-internet.herokuapp.com/iframe");
  }
}
