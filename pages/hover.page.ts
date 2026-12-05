import { Locator, Page } from "@playwright/test";

export class HoverPage {
  private readonly firstUserImage: Locator;
  readonly firstUserName: Locator;
  readonly firstUserProfileLink: Locator;

  constructor(private readonly page: Page) {
    this.firstUserImage = page.getByRole("img", { name: "User Avatar" }).first();
    this.firstUserName = page.getByText("name: user1", { exact: true });
    this.firstUserProfileLink = page.getByRole("link", { name: "View profile" });
  }

  async open(): Promise<void> {
    await this.page.goto("https://the-internet.herokuapp.com/hovers");
  }

  async hoverFirstUser(): Promise<void> {
    await this.firstUserImage.hover();
  }
}
