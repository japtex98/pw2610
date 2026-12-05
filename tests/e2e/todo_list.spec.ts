import { expect, test } from "../../fixtures/e2e/todomvc.fixture";

test("completes the fourth job and shows it in the completed tab", async ({ todoListPage }) => {
  const todos = [
    "Job 1",
    "Job 2",
    "Job 3",
    "Job 4",
    "Job 5",
  ];

  await todoListPage.open();
  await todoListPage.addTodos(todos);
  await todoListPage.completeTodo("Job 4");
  await todoListPage.showCompletedTodos();

  await expect(todoListPage.todoItems).toHaveCount(1);
  await expect(todoListPage.todoItems.getByText("Job 4", { exact: true })).toBeVisible();

  await todoListPage.showActiveTodos();

  await expect(todoListPage.todoItems).toHaveCount(4);
  await expect(todoListPage.todoItems.getByText("Job 4", { exact: true })).toHaveCount(0);
});
