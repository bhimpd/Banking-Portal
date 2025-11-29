import { expect, Page,Locator } from "@playwright/test";
import { Helper } from "./helper";

export class ApiValidator {

  readonly tableHeaderTitleSelector;
  readonly noRowTextSelector;
  

  constructor(private page: Page, private helper: Helper) {
      this.tableHeaderTitleSelector = page.locator("#modal-basic-title");
      this.noRowTextSelector =page.locator(".pq-grid-norows")

  }

  async handleApiAndGrid(apiPath: string, codeSelector: Locator, nameSelector: Locator,expectedTitle:string) {
    // wait for modal/grid
    await expect(this.page.locator(".pq-grid")).toBeVisible({ timeout: 10000 });

    // trigger dropdown + wait for API
    const [apiResponse] = await Promise.all([
      this.page.waitForResponse(resp =>
        resp.url().includes(apiPath) && resp.request().method() === "GET"
      ),
      this.helper.selectDropDownValue(),
      this.page.waitForTimeout(1000)
    ]);

    const body = await apiResponse.json();
    const list = body.data?.dataList ?? [];

    console.log(`${apiPath} -> Records:`, body.data?.totalRecords);
    // console.log("First 3:", list.slice(0, 3));

    if (list.length === 0) {
      await this.helper.assertText(this.noRowTextSelector, "No Rows To Display");
      console.log(` API ${apiPath} returned no records`);
    }

    const randomRow = list[Math.floor(Math.random() * list.length)];
    console.log(" Picked Row:", randomRow);

    //assert the table header title
    await this.helper.assertText(this.tableHeaderTitleSelector, expectedTitle);


    // assert row
    await this.helper.assertSearchGlCodeAndGlName(randomRow.glCode, randomRow.glName);

    // optional pause
    await this.page.waitForTimeout(1000);

    await this.helper.assertTextOnInputValue(codeSelector, randomRow.glCode);
    await this.helper.assertTextOnInputValue(nameSelector, randomRow.glName);

  }
}
