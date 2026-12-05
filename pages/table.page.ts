import { Locator, Page } from "@playwright/test";

export class TablePage {
  private readonly table: Locator;

  constructor(private readonly page: Page) {
    this.table = page.getByRole("table").first();
  }

  async open(): Promise<void> {
    await this.page.goto("https://the-internet.herokuapp.com/tables");
  }

  async getDueData(): Promise<{ fullName: string; due: number }[]> {
    const persons: { fullName: string; due: number }[] = [];
    const rows = this.table.getByRole("row");
    const rowCount = await rows.count();

    for (let i = 1; i < rowCount; i++) {
      const cells = rows.nth(i).getByRole("cell");
      const firstName = await cells.nth(0).innerText();
      const lastName = await cells.nth(1).innerText();
      const dueText = await cells.nth(3).innerText();

      persons.push({
        fullName: `${lastName.trim()} ${firstName.trim()}`,
        due: parseFloat(dueText.replace("$", "")),
      });
    }

    return persons;
  }

  async getMaxDuePersons(): Promise<{ fullName: string; due: number }[]> {
    const persons = await this.getDueData();
    const maxDue = Math.max(...persons.map((person) => person.due));
    return persons.filter((person) => person.due === maxDue);
  }

  async getMinDuePersons(): Promise<{ fullName: string; due: number }[]> {
    const persons = await this.getDueData();
    const minDue = Math.min(...persons.map((person) => person.due));
    return persons.filter((person) => person.due === minDue);
  }
}
