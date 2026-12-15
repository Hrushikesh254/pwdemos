import {test, Locator, expect} from '@playwright/test'

test("static web table", async({page}) =>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const table:Locator= page.locator("table[name='BookTable'] tbody");
    await expect(table).toBeVisible();

    // 1) count number if rows in a table
    // const rows:Locator = page.locator("table[name='BookTable'] tbody tr"); //return all the rows including header
    const rows:Locator = table.locator("tr");//returns all the rows is including header
    await expect(rows).toHaveCount(7); //7 //approach 1

    const rowCount :number=await rows.count();
    console.log("number of rows in a table:", rowCount);
    expect(rowCount).toBe(7); //approach 2

    //2) count number of headers/columns
    // const columns:Locator = page.locator("table[name='BookTable'] tbody tr th")

    const columns:Locator= rows.locator("th");
    await expect(columns).toHaveCount(4); //4 approach 1

    const columnCount:number=await columns.count();
    console.log("number of columns/headers: ", columnCount);
    expect(columnCount).toBe(4); //approach 2

    // 3) read all data from 2nd row(index 2 means 3rd row including header)
    const secondRowCells:Locator=rows.nth(2).locator('td');

    const secondRowTexts: string[]=await secondRowCells.allInnerTexts();

    console.log("2nd row data: ", secondRowTexts); //[ 'Learn Java', 'Mukesh', 'Java', '500' ]

    await expect(secondRowCells).toHaveText([ 'Learn Java', 'Mukesh', 'Java', '500' ]); //assertion

    console.log("printing 2nd row data....")
    for(let text of secondRowTexts)
    {
        console.log(text);
    }

    // 4) read all data from the table (excluding header)
    console.log('printing all table data....');

    const allRowData = await rows.all(); //get all rows locators 
    console.log("BookName Author subject price");

    for(let row of allRowData.slice(1)) //slice(1) ---> skip header row
    {
        const cols = await row.locator('td').allInnerTexts();
        // console.log(cols);
        console.log(cols.join('\t'));
    }

    //5) printing books names where author is mukesh
    console.log("books written by mukesh......")

    const mukeshBooks:string[]=[];

    for(let row of allRowData.slice(1)) //slice(1) --> skip header row 
    {
        const cells = await row.locator('td').allInnerTexts();
        const author=cells[1];
        const book=cells[0];

        if(author === 'Mukesh')
        {
            console.log(`${author} \t ${book}`)
            mukeshBooks.push(book);
        }
    }
    expect(mukeshBooks).toHaveLength(2); //assertion

    // 6) calculTate total price of all books
    let totalPrice:number = 0;
    for(let row of allRowData.slice(1)) 
    {
        const cells = await row.locator('td').allInnerTexts();
        const price = cells[3];

        totalPrice=totalPrice+parseInt(price);
    }
    console.log("total price :", totalPrice)
    expect(totalPrice).toBe(7100); //assertion
})