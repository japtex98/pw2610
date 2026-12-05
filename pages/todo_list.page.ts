import { Locator, Page } from "@playwright/test";

export class TodoListPage {
  private readonly newTodoInput: Locator;
  private readonly completedFilter: Locator;
  private readonly activeFilter: Locator;
  readonly todoItems: Locator;

  constructor(private readonly page: Page) {
    this.newTodoInput = page.getByPlaceholder("What needs to be done?");
    this.completedFilter = page.getByRole("link", { name: "Completed" });
    this.activeFilter = page.getByRole("link", { name: "Active" });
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

  async completeTodo(todo: string): Promise<void> {
    await this.todoItems
      .filter({ hasText: todo })
      .getByRole("checkbox")
      .check();
  }

  async showCompletedTodos(): Promise<void> {
    await this.completedFilter.click();
  }

  async showActiveTodos(): Promise<void> {
    await this.activeFilter.click();
  }
}
