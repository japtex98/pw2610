import { expect, test } from "../../fixtures/e2e/todomvc.fixture";

test("adds five jobs to the todo list", async ({ todoListPage }) => {
  const todos = [
    "Job 1",
    "Job 2",
    "Job 3",
    "Job 4",
    "Job 5",
  ];

  await todoListPage.open();
  await todoListPage.addTodos(todos);

  await expect(todoListPage.todoItems).toHaveCount(todos.length);
  for (const todo of todos) {
    await expect(todoListPage.todoItems.getByText(todo, { exact: true })).toBeVisible();
  }
});
