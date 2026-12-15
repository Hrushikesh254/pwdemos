import { test, expect, Locator } from '@playwright/test';

test("Xpath axes demo", async ({ page }) => {
    // Proceed as soon as the DOM is parsed instead of waiting for slow third-party ad/analytics scripts
    await page.goto("https://www.w3schools.com/html/html_tables.asp", {
        waitUntil: "domcontentloaded",
    });

    // 1. self axis: select <td> element that contains 'Germany'
    const germanyCell: Locator = page.locator("//td[text()='Germany']/self::td");
    await expect(germanyCell).toHaveText("Germany");

    // 2. parent axis: get parent <tr> of the "Germany" cell
    const parentRow: Locator = page.locator("//td[text()='Germany']/parent::tr");
    // await expect(parentRow).toContainText("Maria Anders");
    // await expect(parentRow).toContainText("Alfreds Futterkiste Maria andres Germany");

    console.log(await parentRow.textContent());
});