import { Locator, Page } from "@playwright/test";

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly successHeading: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByRole("textbox", { name: "Username" });
    this.passwordInput = page.getByRole("textbox", { name: "Password" });
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.errorMessage = page.getByText(/Your (username|password) is invalid!/);
    this.successHeading = page.getByRole("heading", {
      name: "Welcome to the Secure Area.",
    });
  }

  async open(): Promise<void> {
    await this.page.goto("https://the-internet.herokuapp.com/login");
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
