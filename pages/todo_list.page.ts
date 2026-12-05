import { Locator, Page } from "@playwright/test";

export class TodoListPage {
  private readonly newTodoInput: Locator;
  readonly todoItems: Locator;

  constructor(private readonly page: Page) {
    this.newTodoInput = page.getByPlaceholder("What needs to be done?");
    this.todoItems = page.getByRole("main").getByRole("listitem");
  }

  async open(): Promise<void> {
    await this.page.goto("https://todomvc.com/examples/react/dist/");
  }

  async addTodos(todos: string[]): Promise<void> {
    for (const todo of todos) {
      await this.newTodoInput.fill(todo);
      await this.newTodoInput.press("Enter");
    }
  }
}
