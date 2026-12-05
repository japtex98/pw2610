import { Locator, Page } from "@playwright/test";

export class HorizontalSliderPage {
  private readonly slider: Locator;
  readonly value: Locator;

  constructor(private readonly page: Page) {
    this.slider = page.getByRole("slider");
    this.value = page.getByText(/^\d+(?:\.\d+)?$/, { exact: true });
  }

  async open(): Promise<void> {
    await this.page.goto("https://the-internet.herokuapp.com/horizontal_slider");
  }

  async moveTo(value: number): Promise<void> {
    let currentValue = Number(await this.value.innerText());

    while (currentValue < value) {
      await this.slider.press("ArrowRight");
      currentValue = Number(await this.value.innerText());
    }
  }
}
