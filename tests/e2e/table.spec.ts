import { test, expect } from "../../fixtures/heroku_test.fixture";

test("Verify maximum due data from table", async ({ tablePage }) => {
  await tablePage.open();
  const personsWithMaxDue = await tablePage.getMaxDuePersons();
  expect(personsWithMaxDue.map((person) => person.fullName)).toStrictEqual([
    "Jason Doe",
  ]);
});

test("Verify minimum due data from table", async ({ tablePage }) => {
  await tablePage.open();
  const personsWithMinDue = await tablePage.getMinDuePersons();
  expect(personsWithMinDue.map((person) => person.fullName)).toStrictEqual([
    "John Smith",
    "Tim Conway",
  ]);
});
