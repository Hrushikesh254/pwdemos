import{test, Locator, expect} from '@playwright/test';

test("verify chrome cup load in dynamic table", async({page})=>{
    await page.goto("https://practice.expandtesting.com/dynamic-table");

    const table:Locator=page.locator("table.table tbody");

    // select all the rows, the nfind number of rows
    const rows:Locator[]=await table.locator("tr").all();
    console.log("number of rows in a table:", rows.length);
    expect(rows).toHaveLength(4);


    //step 1: for chrome process get value of cpu load
    //read each row o check chrome presence
    for(const row of rows)
    {
        row.locator("td").nth(0).innerText();
    }

})