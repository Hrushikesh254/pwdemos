import {test, expect} from '@playwright/test';


//syntax:
/* test("title", () => {

    // step1
    // step2
    // step3
})

*/

test ("Verify page title", async ({page})=>{

    await page.goto("https://automationpractice.techwithjatin.com/", {
        waitUntil: "domcontentloaded",
    });

    let title:string = await page.title();
    console.log("Title:", title);
 
    await expect(page).toHaveTitle("Automation Practice");
})