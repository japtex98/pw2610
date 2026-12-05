import { test as base } from "@playwright/test";
import { TodoListPage } from "../../pages/todo_list.page";

export const test = base.extend<{
  todoListPage: TodoListPage;
}>({
  todoListPage: async ({ page }, use) => {
    await use(new TodoListPage(page));
  },
});

export { expect } from "@playwright/test";
