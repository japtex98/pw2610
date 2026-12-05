import { Locator, Page } from "@playwright/test";

export class DragAndDropPage {
  private readonly firstColumn: Locator;
  private readonly secondColumn: Locator;
  readonly columnAText: Locator;
  readonly columnBText: Locator;

  constructor(private readonly page: Page) {
    this.firstColumn = page.getByText(/^[AB]$/, { exact: true }).nth(0);
    this.secondColumn = page.getByText(/^[AB]$/, { exact: true }).nth(1);
    this.columnAText = this.firstColumn;
    this.columnBText = this.secondColumn;
  }

  async open(): Promise<void> {
    await this.page.goto("https://the-internet.herokuapp.com/drag_and_drop");
  }

  async dragColumnAToB(): Promise<void> {
    await this.firstColumn.dragTo(this.secondColumn);
  }
}
